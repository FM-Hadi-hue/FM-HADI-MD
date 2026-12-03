const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys')
const pino = require('pino')
const express = require('express')
const fs = require('fs')
const path = require('path')

const app = express()
const PORT = process.env.PORT || 3000
const bots = new Map()

async function startBotForUser(userId) {
  const sessionPath = path.join(__dirname, 'sessions', userId)
  if (!fs.existsSync(sessionPath)) fs.mkdirSync(sessionPath, { recursive: true })
  const { state, saveCreds } = await useMultiFileAuthState(sessionPath)
  const { version } = await fetchLatestBaileysVersion()

  const sock = makeWASocket({
    version,
    logger: pino({ level: 'silent' }),
    printQRInTerminal: false,
    auth: state,
    browser: ['FM-HADI-MD', 'Chrome', '1.0.0']
  })

  sock.ev.on('creds.update', saveCreds)
  bots.set(userId, sock)

  sock.ev.on('connection.update', (u) => {
    const { connection, lastDisconnect } = u
    if (connection === 'close') {
      const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut
      if (shouldReconnect) startBotForUser(userId)
      else {
        bots.delete(userId)
        console.log(Bot Logged Out: ${userId})
      }
    }
    if (connection === 'open') console.log(BOT CONNECTED: ${userId} - FM-HADI-MD ONLINE)
  })

  sock.ev.on('messages.upsert', async ({ messages }) => {
    const m = messages[0]
    if (!m.message || m.key.fromMe) return
    const from = m.key.remoteJid
    const text = m.message.conversation || m.message.extendedTextMessage?.text || ''
    if (!text.startsWith('.')) return
    const cmd = text.slice(1).trim().split(' ')[0].toLowerCase()

    if (cmd === 'menu' || cmd === 'help') {
      const menu = *FM-HADI-MD | MULTI BOT*\n\n*Owner:* HADI\n*Your Bot:* ONLINE ✅\n*Prefix:* .\n\n*MAIN MENU*\n.menu - Show Menu\n.ping - Check Speed\n.alive - Bot Status\n.owner - Owner Info\n\n*DOWNLOADER*\n.song - Download Song\n.video - Download Video\n.tiktok - TikTok Download\n\n*GROUP*\n.tagall - Tag All\n.kick - Remove Member\n.promote - Make Admin\n\n*FUN*\n.joke - Joke\n.quote - Quote\n\n*Powered By FM-HADI-MD*
      await sock.sendMessage(from, { text: menu }, { quoted: m })
    }
    if (cmd === 'ping') await sock.sendMessage(from, { text: 'PONG! ⚡\nFM-HADI-MD ONLINE\nSpeed: Fast
