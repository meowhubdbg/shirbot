// ====== שלב 3: נבחר פורמט → הורדה ושליחה ======
const fs = require('fs');
const config = require('../config');
const { formatSelectionState } = require('../state');
const { downloadMp3 } = require('../youtube/download');

async function handleFormatChoice(sock, from, msg, btnId) {
    const chosenVideo = formatSelectionState.get(from);
    if (!chosenVideo) {
        await sock.sendMessage(from, { text: '⏳ הבחירה פגה תוקף, חפש שוב עם !הורדת-שיר' }, { quoted: msg });
        return;
    }
    formatSelectionState.delete(from);
    await sock.sendMessage(from, { react: { text: '⏳', key: msg.key } });

    let filePath;
    try {
        filePath = await downloadMp3(chosenVideo);
    } catch (error) {
        console.error('שגיאה בהורדה:', error);
        await sock.sendMessage(from, { react: { text: '❌', key: msg.key } });
        await sock.sendMessage(from, {
            text: '⚠️ *אופס, שגיאה בהורדה.*\nייתכן שהסרטון ארוך מדי, פרטי, או שיש בעיה אחרת. נסה שיר אחר.',
        }, { quoted: msg });
        return;
    }

    await sock.sendMessage(from, {
        text: `*השיר שבחרת:* ${chosenVideo.title}\n\n📤 *מעלה את השיר לוואטסאפ...*`,
    }, { quoted: msg });

    const messageOptions = {
        caption: `🎶 ${chosenVideo.title}\n\nנשלח על ידי *שירובוט* ✨`,
        fileName: `${chosenVideo.title}.mp3`,
    };
    if (btnId === 'fmt_voice') {
        Object.assign(messageOptions, { audio: { url: filePath }, mimetype: 'audio/mpeg', ptt: true });
    } else if (btnId === 'fmt_doc') {
        Object.assign(messageOptions, { document: { url: filePath }, mimetype: 'audio/mpeg' });
    } else { // fmt_audio (ברירת מחדל)
        Object.assign(messageOptions, { audio: { url: filePath }, mimetype: 'audio/mpeg', ptt: false });
    }

    try {
        await sock.sendMessage(from, messageOptions);
        await sock.sendMessage(from, { react: { text: '✅', key: msg.key } });
        await sock.sendMessage(from, {
            text: `✅ *השיר נשלח בהצלחה!*\n\n🎶 *שירבוט* - רובוט להורדת שירים בוואטסאפ.\n🔗 להצטרפות לקבוצה ולקבלת עדכונים:\n${config.GROUP_INVITE}`,
        });
    } finally {
        if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
}

module.exports = { handleFormatChoice };
