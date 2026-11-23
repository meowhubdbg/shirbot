// ====== שלב 2: נבחר שיר מהרשימה → מציג תפריט פורמט ======
const config = require('../config');
const { userState, formatSelectionState, setWithTTL } = require('../state');
const { sendFormatMenu } = require('../menus/formatMenu');

async function handleSongChoice(sock, from, msg, rowId) {
    const idx = parseInt(rowId.replace('song_', ''), 10);
    const results = userState.get(from);
    if (!results || !results[idx]) {
        await sock.sendMessage(from, { text: '⏳ הבחירה פגה תוקף, חפש שוב עם !הורדת-שיר' }, { quoted: msg });
        return;
    }
    const chosenVideo = results[idx];
    userState.delete(from);
    setWithTTL(formatSelectionState, from, chosenVideo, config.CHOICE_TTL_MS);
    await sendFormatMenu(sock, from, chosenVideo);
}

module.exports = { handleSongChoice };
