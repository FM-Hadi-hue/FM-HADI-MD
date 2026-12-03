const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
  Browsers,
} = require('@whiskeysockets/baileys')
const express = require('express')
const fs = require('fs')
const path = require('path')
const pino = require('pino')
const cfg = require('./config')
const commands = require('./commands')

const app = express()
const PORT = process.env.PORT || 3000
const bots = new Map() // number -> sock
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

fs.mkdirSync(cfg.SESSIONS_DIR, { recursive: true })

// ---------- Bot manager ----------
async function stopBot(number, wipe = false) {
  const sock = bots.get(number)
  if (sock) {
    sock.__stopped = true
    try { sock.end(undefined) } catch {}
    bots.delete(number)
  }
  if (wipe) fs.rmSync(path.join(cfg.SESSIONS_DIR, number), { recursive: true, force: true })
}

async function startBot(number) {
  if (bots.has(number)) return bots.get(number)

  const sessionPath = path.join(cfg.SESSIONS_DIR, number)
  fs.mkdirSync(sessionPath, { recursive: true })
  const { state, saveCreds } = await useMultiFileAuthState(sessionPath)
  const { version } = await fetchLatestBaileysVersion()

  const sock = makeWASocket({
    version,
    auth: state,
    printQRInTerminal: false,
    logger: pino({ level: 'silent' }),
    browser: Browsers.ubuntu('Chrome'),
  })
  bots.set(number, sock)

  sock.ev.on('creds.update', saveCreds)

  sock.ev.on('connection.update', async ({ connection, lastDisconnect }) => {
    if (sock.__stopped) return

    if (connection === 'close') {
      const code = lastDisconnect?.error?.output?.statusCode
      bots.delete(number)
      const registered = state.creds.registered

      if (code === DisconnectReason.loggedOut) {
        console.log(`[${number}] logged out, session removed`)
        return fs.rmSync(sessionPath, { recursive: true, force: true })
      }
      // pairing poora nahi hui aur connection toot gaya: session saaf kar do
      if (!registered && code !== DisconnectReason.restartRequired) {
        return fs.rmSync(sessionPath, { recursive: true, force: true })
      }
      console.log(`[${number}] reconnecting (code ${code})`)
      setTimeout(() => startBot(number).catch(console.error), 3000)
    }

    if (connection === 'open') {
      console.log(`[${number}] CONNECTED as ${cfg.BOT_NAME}`)
      const flag = path.join(sessionPath, '.welcomed')
      if (!fs.existsSync(flag)) {
        fs.writeFileSync(flag, '1')
        try {
          await sock.sendMessage(sock.user.id, {
            image: cfg.BOT_DP,
            caption: `*${cfg.BOT_NAME} CONNECTED* ✅\n\nOwner: ${cfg.OWNER_NAME}\nChannel: ${cfg.CHANNEL_LINK}\nGroup: ${cfg.GROUP_LINK}\n\nType ${cfg.PREFIX}menu to see commands`,
          })
        } catch (e) { console.error('welcome failed', e.message) }
      }
    }
  })

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return
    for (const m of messages) {
      try { await handleMessage(sock, m) } catch (e) { console.error('handler error:', e.message) }
    }
  })

  return sock
}

async function handleMessage(sock, m) {
  if (!m.message || m.key.fromMe || m.key.remoteJid === 'status@broadcast') return

  const msg = m.message
  const body =
    msg.conversation ||
    msg.extendedTextMessage?.text ||
    msg.imageMessage?.caption ||
    msg.videoMessage?.caption ||
    ''
  if (!body.startsWith(cfg.PREFIX)) return

  const parts = body.slice(cfg.PREFIX.length).trim().split(/\s+/)
  const cmd = (parts.shift() || '').toLowerCase()
  const handler = commands[cmd]
  if (!handler) return

  const from = m.key.remoteJid
  const isGroup = from.endsWith('@g.us')
  const sender = (isGroup ? m.key.participant : from) || ''
  const senderNum = sender.split('@')[0].split(':')[0]

  let groupMeta = null, isAdmin = false, isBotAdmin = false
  if (isGroup) {
    groupMeta = await sock.groupMetadata(from)
    const botNum = sock.user.id.split(':')[0].split('@')[0]
    const isAdminOf = (num) =>
      groupMeta.participants.some((p) => p.admin && p.id.split('@')[0].split(':')[0] === num)
    isAdmin = isAdminOf(senderNum)
    isBotAdmin = isAdminOf(botNum)
  }

  const ctx = {
    sock, m, from, isGroup, sender, groupMeta, isAdmin, isBotAdmin,
    args: parts,
    text: parts.join(' '),
    isOwner: senderNum === cfg.OWNER_NUMBER,
    reply: (t) => sock.sendMessage(from, { text: t }, { quoted: m }),
  }
  await handler(ctx)
}

// ---------- Web API ----------
app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))

const hits = new Map() // ip -> [timestamps]
function limited(ip) {
  const now = Date.now()
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000)
  list.push(now)
  hits.set(ip, list)
  return list.length > 5
}

app.post('/api/pair', async (req, res) => {
  try {
    if (limited(req.ip)) return res.status(429).json({ error: 'Too many attempts. Try again in a few minutes.' })

    const number = String(req.body.number || '').replace(/\D/g, '')
    if (number.length < 8 || number.length > 15) {
      return res.status(400).json({ error: 'Enter a valid number with country code, e.g. 923001234567' })
    }

    // purana adhoora attempt ho to saaf kar do
    const existing = bots.get(number)
    if (existing && existing.authState.creds.registered) {
      return res.status(409).json({ error: 'This number is already connected.' })
    }
    if (existing) await stopBot(number, true)

    const sock = await startBot(number)
    await sleep(3000)
    const code = await sock.requestPairingCode(number)
    res.json({ code: code.match(/.{1,4}/g).join('-') })
  } catch (e) {
    console.error('pair error:', e.message)
    res.status(500).json({ error: 'Could not generate a code. Please try again.' })
  }
})

app.get('/api/stats', (_req, res) => res.json({ bots: bots.size }))
app.get('/health', (_req, res) => res.send('ok'))

app.listen(PORT, () => console.log(`${cfg.BOT_NAME} web running on port ${PORT}`))

// ---------- Server start par purane sessions dobara chalao ----------
;(async () => {
  for (const dir of fs.readdirSync(cfg.SESSIONS_DIR)) {
    const credsFile = path.join(cfg.SESSIONS_DIR, dir, 'creds.json')
    if (!fs.existsSync(credsFile)) continue
    try {
      const creds = JSON.parse(fs.readFileSync(credsFile, 'utf8'))
      if (!creds.registered) { fs.rmSync(path.join(cfg.SESSIONS_DIR, dir), { recursive: true, force: true }); continue }
      await startBot(dir)
      await sleep(1500)
    } catch (e) { console.error(`restore ${dir} failed:`, e.message) }
  }
})()

process.on('unhandledRejection', (e) => console.error('unhandledRejection:', e?.message || e))
process.on('uncaughtException', (e) => console.error('uncaughtException:', e?.message || e))
