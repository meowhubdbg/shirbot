// ====== שירבוט — ניהול החיבור וההרצה ======
const { createSocket, shouldReconnect } = require('./connection');
const { registerHandlers } = require('./handlers/router');

async function start() {
    console.log('מתחיל בתהליך אתחול הבוט...');
    const sock = await createSocket();
    registerHandlers(sock);

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect } = update;
        if (connection === 'close') {
            const retry = shouldReconnect(lastDisconnect);
            console.log('החיבור נסגר. מתחבר מחדש:', retry);
            if (retry) {
                start();
            } else {
                console.log('החיבור נסגר סופית (Logged Out). מחק את תיקיית baileys_auth_info וחבר מחדש עם קוד.');
            }
        } else if (connection === 'open') {
            console.log('✅ הבוט מחובר בהצלחה לוואטסאפ!');
        }
    });
}

module.exports = { start };
