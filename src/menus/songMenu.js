// ====== תפריט בחירת שיר — רשימה קלאסית (עובדת גם ב-iOS) ======
const { sendList } = require('baileys-buttons');

function truncate(text, max) {
    return text.length > max ? text.slice(0, max - 1) + '…' : text;
}

async function sendSongMenu(sock, jid, query, videos) {
    await sendList(sock, jid, {
        text: `נמצאו ${videos.length} תוצאות עבור "${query}" 🎶\nבחר שיר מהרשימה:`,
        buttonText: 'בחר שיר 🎵',
        footer: 'שירבוט ✨ | הבחירה תקפה ל-2 דקות',
        sections: [{
            title: 'תוצאות חיפוש',
            rows: videos.map((video, i) => ({
                id: `song_${i}`,
                title: truncate(video.title, 48),
                description: video.timestamp || '',
            })),
        }],
    });
}

module.exports = { sendSongMenu };
