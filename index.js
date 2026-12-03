const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys')
const pino = require('pino')

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState('session')
  const sock = makeWASocket({
    logger: pino({ level: 'silent' }),
    printQRInTerminal: false,
    auth: state,
    browser: ['FM-HADI-MD', 'Chrome', '1.0.0']
  })

  sock.ev.on('creds.update', saveCreds)

  if (!sock.authState.creds.registered) {
    const phone = process.env.PHONE_NUMBER || '923000000000'
    setTimeout(async () => {
      try {
        const code = await sock.requestPairingCode(phone)
        console.log('PAIRING CODE: ' + code)
      } catch (e) { console.log('Pairing Error:', e.message) }
    }, 3000)
  }

  sock.ev.on('connection.update', (u) => {
    const { connection, lastDisconnect } = u
    if (connection === 'close') {
      const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut
      if (shouldReconnect) startBot()
    }
    if (connection === 'open') console.log('BOT CONNECTED - FM-HADI-MD ONLINE')
  })

  sock.ev.on('messages.upsert', async ({ messages }) => {
    const m = messages[0]
    if (!m.message || m.key.fromMe) return
    const from = m.key.remoteJid
    const text = m.message.conversation || m.message.extendedTextMessage?.text || ''
    if (!text.startsWith('.')) return
    const cmd = text.slice(1).trim().split(' ')[0].toLowerCase()

    if (cmd === 'menu' || cmd === 'help') {
      const menu = *FM-HADI-MD | 600+ COMMANDS*\n\n*Owner:* HADI\n*Prefix:* .\n*Status:* ONLINE ✅\n\n*MAIN MENU*\n.menu - Show Menu\n.ping - Check Speed\n.alive - Bot Status\n.owner - Owner Info\n\n*DOWNLOADER*\n.song - Download Song\n.video - Download Video\n.tiktok - TikTok Download\n.fb - Facebook Video\n.insta - Instagram Download\n\n*GROUP*\n.tagall - Tag All Members\n.kick - Remove Member\n.add - Add Member\n.promote - Make Admin\n.demote - Remove Admin\n\n*FUN*\n.joke - Random Joke\n.quote - Random Quote\n.truth - Truth Game\n.dare - Dare Game\n\n*AI*\n.ai - Chat With AI\n.gpt - GPT Chat
      await sock.sendMessage(from, { text: menu }, { quoted: m })
    }
    if (cmd === 'ping') {
      await sock.sendMessage(from, { text: '*
