// ====== חיבור וואטסאפ (Baileys) ======
const {
    default: makeWASocket,
    useMultiFileAuthState,
    DisconnectReason,
    Browsers,
} = require('@whiskeysockets/baileys');
const { Boom } = require('@hapi/boom');
const pino = require('pino');
const config = require('./config');

async function createSocket() {
    const { state, saveCreds } = await useMultiFileAuthState(config.AUTH_DIR);

    const sock = makeWASocket({
        logger: pino({ level: 'silent' }),
        auth: state,
        browser: Browsers.ubuntu('Chrome'),
        printQRInTerminal: false,
    });

    // חיבור ראשוני באמצעות קוד צימוד
    if (!sock.authState.creds.registered) {
        console.log('נדרש חיבור ראשוני באמצעות קוד...');
        setTimeout(async () => {
            try {
                const code = await sock.requestPairingCode(config.MY_WHATSAPP_NUMBER);
                console.log('------------------------------------------------');
                console.log("בטלפון שלך, עבור אל 'מכשירים מקושרים' > 'קישור מכשיר' > 'קישור באמצעות מספר טלפון'");
                console.log(`קוד החיבור שלך הוא: ${code}`);
                console.log('------------------------------------------------');
            } catch (error) {
                console.error('נכשל ביצירת קוד חיבור:', error);
                process.exit(1);
            }
        }, 3000);
    }

    sock.ev.on('creds.update', saveCreds);
    return sock;
}

function shouldReconnect(lastDisconnect) {
    return (lastDisconnect?.error instanceof Boom)?.output?.statusCode !== DisconnectReason.loggedOut;
}

module.exports = { createSocket, shouldReconnect };
