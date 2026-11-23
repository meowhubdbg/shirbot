// ====== שלב 1: !הורדת-שיר → חיפוש והצגת רשימה ======
const config = require('../config');
const { userState, setWithTTL } = require('../state');
const { searchSongs } = require('../youtube/search');
const { sendSongMenu } = require('../menus/songMenu');

async function handleSearch(sock, from, msg, query) {
    if (!query) {
        await sock.sendMessage(from, { text: '🤔 אנא ספק שם של שיר לחיפוש.' }, { quoted: msg });
        return;
    }
    try {
        await sock.sendMessage(from, { react: { text: '🔎', key: msg.key } });
        const top = await searchSongs(query);
        if (top.length === 0) {
            await sock.sendMessage(from, { react: { text: '❌', key: msg.key } });
            await sock.sendMessage(from, { text: 'לא נמצאו תוצאות עבור החיפוש שלך.' }, { quoted: msg });
            return;
        }
        await sock.sendMessage(from, { react: { text: '✅', key: msg.key } });
        setWithTTL(userState, from, top, config.CHOICE_TTL_MS);
        await sendSongMenu(sock, from, query, top);
    } catch (error) {
        console.error('שגיאה בחיפוש:', error);
        await sock.sendMessage(from, { react: { text: '⚠️', key: msg.key } });
        await sock.sendMessage(from, { text: 'אופס, משהו השתבש במהלך החיפוש.' }, { quoted: msg });
    }
}

module.exports = { handleSearch };
