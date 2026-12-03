const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys')
const express = require('express')
const fs = require('fs')
const path = require('path')
const pino = require('pino')
const app = express()
const PORT = process.env.PORT || 3000

// ===== FM-HADI-MD CONFIG - FINAL =====
const OWNER_NAME = "HADI"
const OWNER_NUMBER = "923000000000"
const BOT_NAME = "FM-HADI-MD"
const CHANNEL_LINK = "https://whatsapp.com/channel/0029VbEI9fREAKWIbZsmUq2k"
const GROUP_LINK = "https://chat.whatsapp.com/CLGMYwRnE3mA3CtWk6puWq?s=cl&p=a&iam=2"
const BOT_DP = "https://raw.githubusercontent.com/stfu_haadiw/FM-HADI-MD/main/dp.jpg"
const OWNER_INSTA = "@stfu_haadiw"

const bots = new Map()
const SESSIONS_DIR = path.join(__dirname, 'sessions')
if (!fs.existsSync(SESSIONS_DIR)) fs.mkdirSync(SESSIONS_DIR)

// ===== TERA WALA MENU =====
const MENU_TEXT = `╔═══════════════════════╗
║   ⚡ FM-HADI-MD ⚡   ║
║  ULTRA PREMIUM BOT  ║
╚═══════════════════════╝
┏━━━━━━━━━━━━━━━━━━━━━━━┓
┃ 👑 OWNER: FM-HADI
┃ 🤖 VERSION: V2 ULTRA
┃ ⚡ STATUS: ONLINE
┃ 📦 TOTAL: 600+ COMMANDS
┃ 🔥 PREFIX: .
┗━━━━━━━━━━━━━━━━━━━━━━━┛

╔═══〘 📢 JOIN US 〙═══╗
║
║ 📢 FOLLOW OUR CHANNEL
║ 👇 CLICK BELOW 👇
║ https://whatsapp.com/channel/0029VbEI9fREAKWIbZsmUq2k
║
║ 👥 JOIN OUR GROUP
║ 👇 CLICK BELOW 👇
║ https://chat.whatsapp.com/CLGMYwRnE3mA3CtWk6puWq
║
╚═══════════════════════╝

╔═══〘 🤖 MAIN 〙═══╗
║
║ ➤ .menu
║ ➤ .menu2
║ ➤ .ping
║ ➤ .ping2
║ ➤ .alive
║ ➤ .bot
║ ➤ .owner
║ ➤ .uptime
║ ➤ .fetch
║ ➤ .repo
║ ➤ .cid
║ ➤ .timenow
║ ➤ .date
║ ➤ .url
║
╚═══════════════════════╝

╔═══〘 🤖 AI 〙═══╗
║
║ ➤ .chatgpt1
║ ➤ .chatgpt2
║ ➤ .chatgpt3
║ ➤ .chatgpt4
║ ➤ .chatgptplus
║ ➤ .gpt35
║ ➤ .gpt4
║ ➤ .gpt4o
║ ➤ .gpt4omini
║ ➤ .claude1
║ ➤ .claude2
║ ➤ .claude3
║ ➤ .claude35
║ ➤ .claude4
║ ➤ .claudeopus
║ ➤ .claudecoder
║ ➤ .claudecode
║ ➤ .gemini1
║ ➤ .gemini2
║ ➤ .gemini3
║ ➤ .geminipro
║ ➤ .geminiflash
║ ➤ .geminiultra
║ ➤ .codegemini
║ ➤ .grok1
║ ➤ .grok2
║ ➤ .grok3
║ ➤ .grok4
║ ➤ .grok
║ ➤ .deepseek
║ ➤ .deepseekv3
║ ➤ .deepseekr1
║ ➤ .deepseekcoder
║ ➤ .codegpt
║ ➤ .cursorai
║ ➤ .copilot
║ ➤ .copilotpro
║ ➤ .blackbox
║ ➤ .phind
║ ➤ .windsurf
║ ➤ .devin
║ ➤ .codeqwen
║ ➤ .starcoder2
║ ➤ .codellama
║ ➤ .codegemma
║ ➤ .llama
║ ➤ .llama2
║ ➤ .llama3
║ ➤ .mistral
║ ➤ .mixtral
║ ➤ .qwen
║ ➤ .phi4
║ ➤ .bard
║ ➤ .ai
║ ➤ .kimi
║ ➤ .kimihelp
║ ➤ .moonshot
║ ➤ .kiamiga
║ ➤ .lumin
║ ➤ .lumina
║ ➤ .luminai
║ ➤ .lightai
║ ➤ .perplexity
║ ➤ .perplex
║ ➤ .askai
║ ➤ .brain
║ ➤ .think
║ ➤ .mathgpt
║ ➤ .math
║ ➤ .calculator
║ ➤ .algebra
║ ➤ .geometry
║ ➤ .islam
║ ➤ .islamcity
║ ➤ .hadith
║ ➤ .quran
║ ➤ .fiqh
║ ➤ .sunnah
║ ➤ .grammar
║ ➤ .spellcheck
║ ➤ .correct
║ ➤ .grammarly
║ ➤ .proofread
║ ➤ .aiimage
║
╚═══════════════════════╝

╔═══〘 🕌 ISLAMIC 〙═══╗
║
║ ➤ .namaz
║ ➤ .dua
║ ➤ .quran
║ ➤ .kalma
║ ➤ .allah
║ ➤ .praytime
║ ➤ .morning
║ ➤ .night
║
╚═══════════════════════╝

╔═══〘 😂 FUN 〙═══╗
║
║ ➤ .ringtone
║ ➤ .compatibility
║ ➤ .aura
║ ➤ .roast
║ ➤ .8ball
║ ➤ .compliment
║ ➤ .lovetest
║ ➤ .emoji
║ ➤ .quote
║ ➤ .bacha
║ ➤ .bachi
║ ➤ .marige
║ ➤ .ship
║ ➤ .breakup
║ ➤ .husband
║ ➤ .wife
║ ➤ .propose
║ ➤ .crush
║ ➤ .kiss2
║ ➤ .hack
║ ➤ .cry
║ ➤ .cuddle
║ ➤ .bully
║ ➤ .hug
║ ➤ .awoo
║ ➤ .lick
║ ➤ .pat
║ ➤ .smug
║ ➤ .bonk
║ ➤ .yeet
║ ➤ .blush
║ ➤ .handhold
║ ➤ .highfive
║ ➤ .nom
║ ➤ .wave
║ ➤ .smile
║ ➤ .wink
║ ➤ .glomp
║ ➤ .bite
║ ➤ .poke
║ ➤ .cringe
║ ➤ .dance
║ ➤ .kill
║ ➤ .slap
║ ➤ .kiss
║ ➤ .confy
║ ➤ .eevee
║ ➤ .fluff
║ ➤ .lay
║ ➤ .pout
║ ➤ .tail
║ ➤ .tickle
║ ➤ .roll
║ ➤ .coinflip
║ ➤ .flip
║ ➤ .pick
║ ➤ .shapar
║ ➤ .rate
║ ➤ .joke
║ ➤ .flirt2
║ ➤ .truth
║ ➤ .dare
║ ➤ .fact
║ ➤ .pickupline
║ ➤ .character
║ ➤ .repeat
║ ➤ .send
║
╚═══════════════════════╝

╔═══〘 💬 FUN TEXT 〙═══╗
║
║ ➤ .ishqmeter
║ ➤ .andhaishq
║ ➤ .lafzmohabbat
║ ➤ .pehlinazar
║ ➤ .dillagi
║ ➤ .khoobsurat
║ ➤ .dhadkan
║ ➤ .pehlaakhat
║ ➤ .ziddidil
║ ➤ .yaadaata
║ ➤ .taubatauba
║ ➤ .pehlamuhabbat
║ ➤ .wafaimtihaan
║ ➤ .donokikahani
║ ➤ .gulabbhejo
║ ➤ .aankhein
║ ➤ .shayarban
║ ➤ .dushmandost
║ ➤ .tangkarna
║ ➤ .smilechurao
║ ➤ .jaan
║ ➤ .qismatwala
║ ➤ .jhoothpyaar
║ ➤ .siyaanibaat
║ ➤ .mohabbatqarz
║ ➤ .nazarutarao
║ ➤ .romanticbakwaas
║ ➤ .aashiqanaaward
║ ➤ .mohabbatetari
║ ➤ .dilkhol
║ ➤ .gussapyaar
║ ➤ .jasoos
║ ➤ .tangaphanda
║ ➤ .muftadvice
║ ➤ .nakhrebaaz
║ ➤ .anokhapyaar
║ ➤ .bhaagaya
║ ➤ .khushnaseebi
║ ➤ .ronewala
║ ➤ .waqtguzarna
║ ➤ .chandsa
║ ➤ .dostyadildar
║ ➤ .galatfehmi
║ ➤ .perfectmatch
║ ➤ .raazkhola
║ ➤ .mohabbatdarjaaa
║ ➤ .dua
║ ➤ .khwaabon
║ ➤ .akela
║ ➤ .bewafa
║ ➤ .chakkar
║ ➤ .ullubana
║ ➤ .taalibaajao
║ ➤ .neendurai
║ ➤ .chatpata
║ ➤ .waitingroom
║ ➤ .taj
║ ➤ .lafangaa
║ ➤ .chocolatewala
║ ➤ .baatkaatna
║ ➤ .palat
║ ➤ .gaanasunao
║ ➤ .haaththamna
║ ➤ .chuprahna
║ ➤ .phoolonkahaar
║ ➤ .ghoordekha
║ ➤ .bahaana
║ ➤ .tarkeeb
║ ➤ .hassichhupa
║ ➤ .mobileband
║ ➤ .pagalpancer
║ ➤ .wallpaper
║ ➤ .donobaat
║ ➤ .kaanpakadna
║ ➤ .taqdir
║ ➤ .kapkapi
║ ➤ .taarifcommit
║ ➤ .captioncontest
║ ➤ .zyadasocha
║ ➤ .ghazab
║ ➤ .onlinedekhna
║ ➤ .dushmankadushman
║ ➤ .buraanaamano
║ ➤ .mirrormirror
║ ➤ .merahero
║ ➤ .natkhat
║ ➤ .pareshan
║ ➤ .interview
║ ➤ .kheltamaam
║ ➤ .rishtapakka
║ ➤ .pyaardukaan
║ ➤ .zabaansambhlo
║ ➤ .jhootawada
║ ➤ .sonawala
║ ➤ .gossip
║ ➤ .funnyrishtedar
║ ➤ .aankheband
║ ➤ .alvidanahi
║ ➤ .personalitytest
║ ➤ .superpower
║ ➤ .pastlife
║ ➤ .darksecret
║ ➤ .celebmatch
║ ➤ .lifebattery
║ ➤ .desimom
║ ➤ .desidad
║ ➤ .khanajudge
║ ➤ .rishtaaunt
║ ➤ .challenge
║ ➤ .friendtype
║ ➤ .pakoraweather
║ ➤ .result
║ ➤ .cricketcomm
║ ➤ .shadiprediction
║ ➤ .stresslevel
║ ➤ .motivationalslap
║ ➤ .wikifact
║ ➤ .animepersonality
║ ➤ .weathermood
║ ➤ .taunt
║ ➤ .gharkawifi
║ ➤ .lovecalc2
║ ➤ .problems
║ ➤ .hugkr
║ ➤ .mildroast
║ ➤ .wisdomcookie
║ ➤ .monsterenergy
║ ➤ .socialmedia
║ ➤ .whatanimal
║ ➤ .typingspeed
║ ➤ .nightowl
║ ➤ .pizzaorbiryani
║ ➤ .emotionaldamage
║ ➤ .complainbox
║ ➤ .numbergame
║ ➤ .naamatlab
║ ➤ .compliment2
║ ➤ .examseason
║ ➤ .pakfact
║ ➤ .storygenerate
║ ➤ .botroast
║ ➤ .weeklyreport
║ ➤ .soulcolor
║ ➤ .shukria
║ ➤ .desiwisdom
║ ➤ .kindness
║ ➤ .newcmds
║ ➤ .taglafz
║ ➤ .filmyentry
║ ➤ .sachaashiq
║ ➤ .dilkebaat
║ ➤ .pyaarstatus
║ ➤ .shipname
║ ➤ .aajkadil
║ ➤ .pyaarshayari
║ ➤ .mohabattracker
║ ➤ .funmenu
║ ➤ .areeba
║
╚═══════════════════════╝

╔═══〘 🖼️ IMAGE 〙═══╗
║
║ ➤ .remini
║ ➤ .blur
║ ➤ .happy
║ ➤ .angry
║ ➤ .sad
║ ➤ .shy
║ ➤ .moon
║ ➤ .confused
║ ➤ .hot
║ ➤ .nikal
║ ➤ .fancy
║ ➤ .removebg
║ ➤ .removebg2
║ ➤ .removebg3
║ ➤ .simdata
║ ➤ .ssweb
║ ➤ .boost
║ ➤ .hashtag
║ ➤ .unblur
║ ➤ .ba
║ ➤ .waifu
║ ➤ .neko
║ ➤ .kitsune
║ ➤ .husbando
║ ➤ .animegirl
║ ➤ .animeboy
║ ➤ .catgirl
║ ➤ .foxgirl
║ ➤ .kawaii
║ ➤ .otaku
║ ➤ .manga
║ ➤ .cosplay
║ ➤ .schoolgirl
║ ➤ .maid
║ ➤ .uniform
║ ➤ .fantasy
║ ➤ .warrior
║ ➤ .samurai
║ ➤ .ninja
║ ➤ .magical
║ ➤ .demon
║ ➤ .angel
║ ➤ .vampire
║ ➤ .elf
║ ➤ .princess
║ ➤ .prince
║ ➤ .chibi
║ ➤ .idol
║ ➤ .gamer
║ ➤ .cyberpunk
║ ➤ .aesthetic
║ ➤ .vintage
║ ➤ .sport
║ ➤ .winter
║ ➤ .summer
║ ➤ .spring
║ ➤ .autumn
║ ➤ .moonlight
║ ➤ .starlight
║ ➤ .sunset
║ ➤ .rainy
║ ➤ .cloudy
║ ➤ .ocean
║ ➤ .mountain
║ ➤ .forest
║ ➤ .cherry
║ ➤ .dragon
║ ➤ .phoenix
║ ➤ .spirit
║ ➤ .mystic
║ ➤ .anime
║ ➤ .couplepp
║ ➤ .pies
║ ➤ .dewatemark
║
╚═══════════════════════╝

╔═══〘 🎨 LOGO 〙═══╗
║
║ ➤ .advglow
║ ➤ .amongus
║ ➤ .bplogo
║ ➤ .bpstyle
║ ➤ .cartoonstyle
║ ➤ .deletetext
║ ➤ .clouds
║ ➤ .flag3d
║ ➤ .freecreate
║ ➤ .galaxy
║ ➤ .galaxywp
║ ➤ .glitch
║ ➤ .glow
║ ➤ .gradient
║ ➤ .lightfx
║ ➤ .logomaker
║ ➤ .luxurygold
║ ➤ .neon
║ ➤ .papercut
║ ➤ .pixelglitch
║ ➤ .royal
║ ➤ .sand
║ ➤ .typography
║ ➤ .beach
║ ➤ .underwater
║ ➤ .watercolor
║ ➤ .write
║
╚═══════════════════════╝

╔═══〘 👥 GROUP 〙═══╗
║
║ ➤ .autoapprove
║ ➤ .chreact
║ ➤ .chvote
║ ➤ .gcstatus2
║ ➤ .gcstatus
║ ➤ .unmute
║ ➤ .mute
║ ➤ .tagall
║ ➤ .kick
║ ➤ .promote
║ ➤ .demote
║ ➤ .gcpp
║ ➤ .revoke
║ ➤ .link
║ ➤ .ginfo
║ ➤ .updategdesc
║ ➤ .updategname
║ ➤ .poll
║ ➤ .out
║ ➤ .newgc
║ ➤ .end
║ ➤ .join
║ ➤ .invite
║ ➤ .tag
║ ➤ .acceptall
║ ➤ .rejectall
║ ➤ .requests
║ ➤ .accept
║ ➤ .reject
║ ➤ .add
║
╚═══════════════════════╝

╔═══〘 👑 OWNER 〙═══╗
║
║ ➤ .vv
║ ➤ .block
║ ➤ .unblock
║ ➤ .blocklist
║ ➤ .leave
║ ➤ .hidetag
║ ➤ .ik
║ ➤ .pair
║ ➤ .countx
║ ➤ .count
║ ➤ .vv3
║
╚═══════════════════════╝

╔═══〘 ⚙️ SETTINGS 〙═══╗
║
║ ➤ .antistatusmention
║ ➤ .antitag
║ ➤ .del
║ ➤ .statuslike
║ ➤ .botdp
║ ➤ .welcome
║ ➤ .goodbye
║ ➤ .setwelcome
║ ➤ .setgoodbye
║ ➤ .banlist
║ ➤ .ban
║ ➤ .unban
║ ➤ .sudo
║ ➤ .delsudo
║ ➤ .listsudo
║ ➤ .antiedit
║ ➤ .editpath
║ ➤ .autoread
║ ➤ .antilink
║ ➤ .antidelete
║ ➤ .recording
║ ➤ .statusview
║ ➤ .autoreact
║ ➤ .anticall
║ ➤ .anticallmsg
║ ➤ .adminaction
║ ➤ .autotyping
║ ➤ .online
║ ➤ .mode
║ ➤ .prefix
║ ➤ .botname
║ ➤ .ownername
║ ➤ .ownernumber
║ ➤ .description
║ ➤ .stickername
║ ➤ .delpath
║ ➤ .reactemojis
║ ➤ .owneremojis
║ ➤ .settings
║
╚═══════════════════════╝

╔═══〘 📥 DOWNLOAD 〙═══╗
║
║ ➤ .autodownload
║ ➤ .apk
║ ➤ .fb
║ ➤ .mega
║ ➤ .tiktok
║ ➤ .wastatus
║ ➤ .modapk
║ ➤ .pinterest
║ ➤ .tgsticker
║ ➤ .tiktokphoto
║ ➤ .tiktokgirl
║ ➤ .tts
║ ➤ .instagram
║ ➤ .mediafire
║ ➤ .play
║ ➤ .video
║ ➤ .hdvideo
║ ➤ .iphonchat
║
╚═══════════════════════╝

╔═══〘 🔍 SEARCH 〙═══╗
║
║ ➤ .img
║ ➤ .pinterestimg
║ ➤ .lyrics
║ ➤ .amazon
║ ➤ .fbsearch
║ ➤ .appstore
║ ➤ .playstore
║ ➤ .spotify
║ ➤ .spotifyweb
║ ➤ .spotifyplaylist
║ ➤ .ytmusic
║ ➤ .ytalbum
║ ➤ .soundcloud
║ ➤ .cookpad
║ ➤ .recipe
║ ➤ .anilist
║ ➤ .xsearch
║ ➤ .google
║ ➤ .searchsticker
║ ➤ .github
║ ➤ .pinsearch
║ ➤ .githubstalk
║ ➤ .news
║ ➤ .weather
║ ➤ .getpp
║
╚═══════════════════════╝

╔═══〘 🛠️ UTILITY 〙═══╗
║
║ ➤ .msg
║ ➤ .rcolor
║ ➤ .binary
║ ➤ .dbin
║ ➤ .base64
║ ➤ .unbase64
║ ➤ .urlencode
║ ➤ .urldecode
║ ➤ .timenow
║ ➤ .date
║ ➤ .url
║ ➤ .npm
║ ➤ .readmore
║
╚═══════════════════════╝

╔═══〘 🏷️ STICKER 〙═══╗
║
║ ➤ .take
║ ➤ .sticker
║
╚═══════════════════════╝

╔═══〘 💛 RESPECT 〙═══╗
║
║ ➤ .respect
║ ➤ .salute
║ ➤ .salam
║ ➤ .adab
║ ➤ .jazakallah
║ ➤ .thankyou
║ ➤ .sorry
║ ➤ .maafi
║ ➤ .tazeem
║ ➤ .izzat
║ ➤ .qadr
║ ➤ .ahsan
║ ➤ .mehrbani
║ ➤ .nawaz
║ ➤ .salaam
║ ➤ .tasleem
║ ➤ .shandar
║ ➤ .zabardast
║ ➤ .kamaal
║ ➤ .lajawab
║ ➤ .mashallah
║ ➤ .subhanallah
║ ➤ .barkatein
║ ➤ .duain
║ ➤ .khidmat
║ ➤ .ehtram
║ ➤ .appreciation
║ ➤ .proud
║ ➤ .grateful
║ ➤ .karam
║ ➤ .inayat
║ ➤ .lutf
║ ➤ .mihr
║ ➤ .shafqat
║ ➤ .rahmat
║ ➤ .naimat
║ ➤ .congratulations
║ ➤ .mubarak
║ ➤ .badhai
║ ➤ .tahseen
║ ➤ .afreen
║ ➤ .wah
║ ➤ .khushi
║ ➤ .dilse
║ ➤ .legend
║ ➤ .hero
║ ➤ .superstar
║ ➤ .rockstar
║ ➤ .champion
║ ➤ .boss
║ ➤ .king
║ ➤ .queen
║ ➤ .gem
║ ➤ .diamond
║ ➤ .precious
║ ➤ .valuable
║ ➤ .deserving
║ ➤ .inspiration
║ ➤ .rolemodel
║ ➤ .mentor
║ ➤ .genius
║ ➤ .talent
║ ➤ .skillful
║ ➤ .awesome
║ ➤ .wonderful
║ ➤ .fantastic
║ ➤ .excellence
║ ➤ .perfect
║ ➤ .blessed
║
╚═══════════════════════╝

╔═══〘 🔓 UNBAN 〙═══╗
║
║ ➤ .unban2
║ ➤ .unban3
║ ➤ .unban4
║ ➤ .unban5
║ ➤ .unban6
║ ➤ .unban7
║ ➤ .unban8
║ ➤ .unban9
║ ➤ .unban10
║ ➤ .unban11
║ ➤ .unban12
║ ➤ .unban13
║ ➤ .unban14
║ ➤ .unban15
║ ➤ .unban16
║ ➤ .unban17
║ ➤ .unban18
║ ➤ .unban19
║ ➤ .unban20
║ ➤ .unban21
║ ➤ .unban22
║ ➤ .unban23
║ ➤ .unban24
║ ➤ .unban25
║ ➤ .unban26
║ ➤ .unban27
║ ➤ .unban28
║ ➤ .unban29
║ ➤ .unban30
║ ➤ .unban31
║ ➤ .unban32
║ ➤ .unban33
║ ➤ .unban34
║ ➤ .unban35
║ ➤ .unban36
║ ➤ .unban37
║ ➤ .unban38
║ ➤ .unban39
║ ➤ .unban40
║ ➤ .unban41
║ ➤ .unban42
║ ➤ .unban43
║ ➤ .unban44
║ ➤ .unban45
║ ➤ .unban46
║ ➤ .unban47
║ ➤ .unban48
║ ➤ .unbanlist
║ ➤ .unbanguide
║
╚═══════════════════════╝

╔═══════════════════════╗
║ ⚡ FM-HADI-MD ⚡
║ POWERED BY FM-HADI
║ THANKS FOR USING BOT
╚═══════════════════════╝`

async function startBotForUser(number) {
  if (bots.has(number)) return bots.get(number)
  const sessionPath = path.join(SESSIONS_DIR, number)
  if (!fs.existsSync(sessionPath)) fs.mkdirSync(sessionPath, { recursive: true })
  const { state, saveCreds } = await useMultiFileAuthState(sessionPath)
  const { version } = await fetchLatestBaileysVersion()
  const sock = makeWASocket({ version, auth: state, printQRInTerminal: false, logger: pino({ level: 'silent' }), browser: [BOT_NAME, 'Chrome', '1.0'] })
  sock.ev.on('creds.update', saveCreds)
  sock.ev.on('connection.update', async (u) => {
    const { connection, lastDisconnect } = u
    if (connection === 'close') {
      const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut
      if (shouldReconnect) startBotForUser(number)
      else { bots.delete(number); fs.rmSync(sessionPath, { recursive: true, force: true }) }
    }
    if (connection === 'open') {
      console.log(BOT CONNECTED: ${number} - ${BOT_NAME})
      try { await sock.sendMessage(sock.user.id, { image: { url: BOT_DP }, caption: *${BOT_NAME} CONNECTED* ✅\n\nOwner: ${OWNER_NAME}\nChannel: ${CHANNEL_LINK}\nGroup: ${GROUP_LINK} }) } catch {}
    }
  })

  sock.ev.on('messages.upsert', async ({ messages }) => {
    const m = messages[0]
    if (!m.message || m.key.fromMe) return
    const from = m.key.remoteJid
    const body = m.message.conversation || m.message.extendedTextMessage?.text || m.message.imageMessage?.caption || ''
    if (!body.startsWith('.')) return
    const args = body.slice(1).trim().split(' ')
    const cmd = args[0].toLowerCase()
    const reply = (t) => sock.sendMessage(from, { text: t }, { quoted: m })
    if (cmd === 'ping') return reply('PONG 🏓\nSpeed: Fast\nBot: ' + BOT_NAME)
    if (cmd === 'alive') return sock.sendMessage(from, { image: { url: BOT_DP }, caption: *${BOT_NAME} ONLINE* ✅\n\nOwner: ${OWNER_NAME} - ${OWNER_INSTA}\nCommands: 600+\nChannel: ${CHANNEL_LINK} }, { quoted: m })
    if (cmd === 'owner') return reply(*OWNER: ${OWNER_NAME}*\nInsta: ${OWNER_INSTA}\nBot: ${BOT_NAME})
    if (cmd === 'channel') return reply(*JOIN MY CHANNEL* 📢\n${CHANNEL_LINK})
    if (cmd === 'group' || cmd === 'gc') return reply(*JOIN MY GROUP* 👥\n${GROUP_LINK})
    if (cmd === 'dp') return sock.sendMessage(from, { image: { url: BOT_DP }, caption: *${BOT_NAME} DP* ❤️\nBy ${OWNER_NAME} }, { quoted: m })
    if (cmd === 'menu' || cmd === 'help') return sock.sendMessage(from, { image: { url: BOT_DP }, caption: MENU_TEXT }, { quoted: m })
    if (cmd === 'menu2') return reply(MENU_TEXT)
  })
  bots.set(number, sock)
  return sock
}

app.get('/pair', async (req, res) => {
  const number = req.query.number
  if (!number) return res.json({ error: 'Please give ?number=923000000000' })
  try {
    const sock = await startBotForUser(number)
    if (sock.authState.creds.registered) return res.json({ success: true, message: 'Already Connected' })
    const code = await sock.requestPairingCode(number)
    res.json({ success: true, number, pairing_code: code, message: 'WhatsApp > Linked Devices > Link with Phone Number me ye code dalo' })
  } catch (e) { res.json({ success: false, error: e.message }) }
})

app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>FM-HADI-MD - Multi Bot</title>
<style>
body{background:#0a0a0a;color:#fff;font-family:Arial;text-align:center;padding:20px}
.box{background:#1a1a1a;padding:25px;border-radius:20px;max-width:400px;margin:auto;border:2px solid #25D366;box-shadow:0 0 20px #25D366}
img{width:130px;height:130px;border-radius:50%;border:3px solid #25D366;object-fit:cover}
h1{color:#25D366;margin:10px 0 5px}
input{width:90%;padding:14px;border-radius:10px;border:none;margin:10px 0;font-size:16px;text-align:center}
button{width:95%;padding:14px;background:#25D366;color:#fff;border:none;border-radius:10px;font-size:18px;font-weight:bold;cursor:pointer}
#result{margin-top:15px;background:#222;padding:15px;border-radius:10px;display:none}
.code{font-size:32px;letter-spacing:5px;color:#25D366;font-weight:bold}
a{color:#25D366;text-decoration:none}
.btn2{display:block;margin:8px 0;background:#222;padding:12px;border-radius:10px}
</style>
</head>
<body>
<div class="box">
<img src="${BOT_DP}">
<h1>FM-HADI-MD</h1>
<p>🔥 600+ Commands Multi Bot 🔥</p>
<p>Owner: <b>HADI</b> | @stfu_haadiw</p>
<input id="num" placeholder="923000000000 - Number Likho">
<button onclick="getCode()">GET PAIRING CODE</button>
<div id="result"><p>Apna Code Copy Karo:</p><div class="code" id="code"></div><p>WhatsApp > Linked Devices > Link With Phone Number</p></div>
<a class="btn2" href="${CHANNEL_LINK}">📢 Join Channel</a>
<a class="btn2" href="${GROUP_LINK}">👥 Join Group</a>
<p>Active Bots: ${bots.size}</p>
<p>Status: <span style="color:#25D366">● ONLINE</span></p>
</div>
<script>
async function getCode(){
let n=document.getElementById('num').value;
if(!n) return alert('Number Likho Pehle');
let r=await fetch('/pair?number='+n);
let d=await r.json();
if(d.pairing_code){document.getElementById('result').style.display='block';document.getElementById('code').innerText=d.pairing_code;}
else alert(d.error||d.message);
}
</script>
</body>
</html>
  `)
})

app.listen(PORT, () => console.log(MULTI BOT RUNNING ON ${PORT})
