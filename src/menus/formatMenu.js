// ====== תפריט בחירת פורמט — כפתורי quick_reply (מקסימום 3 בהודעה) ======
const { sendButtons } = require('baileys-buttons');

async function sendFormatMenu(sock, jid, video) {
    await sendButtons(sock, jid, {
        text: `*השיר שנבחר:* ${video.title}\n\nאיך תרצה לקבל אותו?`,
        footer: 'שירבוט 🎶',
        buttons: [
            { id: 'fmt_audio', displayText: '🎵 קובץ שמע' },
            { id: 'fmt_voice', displayText: '🎤 הודעה קולית' },
            { id: 'fmt_doc', displayText: '📄 כמסמך' },
        ],
    });
}

module.exports = { sendFormatMenu };
