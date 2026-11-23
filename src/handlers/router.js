// ====== ניתוב הודעות נכנסות ======
const config = require('../config');
const { userState, formatSelectionState } = require('../state');
const { findChoiceId } = require('./choiceParser');
const { handleSearch } = require('./search');
const { handleSongChoice } = require('./songChoice');
const { handleFormatChoice } = require('./formatChoice');

// מילות גיבוי למקרה שהמשתמש מקליד במקום ללחוץ
const FORMAT_WORDS = [
    [/שמע|🎵/, 'fmt_audio'],
    [/קולית|🎤/, 'fmt_voice'],
    [/מסמך|📄/, 'fmt_doc'],
];

function registerHandlers(sock) {
    sock.ev.on('messages.upsert', async (m) => {
        const msg = m.messages[0];
        if (!msg.message || msg.key.fromMe) return;
        const from = msg.key.remoteJid;

        // 1. לחיצה על כפתור (בחירת פורמט)
        const btnId = findChoiceId(msg.message, 'fmt_');
        if (btnId) return handleFormatChoice(sock, from, msg, btnId);

        // 2. בחירת שורה מהרשימה (בחירת שיר)
        const rowId = findChoiceId(msg.message, 'song_');
        if (rowId) return handleSongChoice(sock, from, msg, rowId);

        // 3. פקודות טקסט
        const text = (msg.message.conversation || msg.message.extendedTextMessage?.text || '').trim();

        // 4. גיבוי: הקלדת מילה במקום לחיצה, כשהבוט מחכה לבחירת פורמט
        if (formatSelectionState.has(from) && text && !text.startsWith('!')) {
            for (const [re, id] of FORMAT_WORDS) {
                if (re.test(text)) return handleFormatChoice(sock, from, msg, id);
            }
        }

        // 5. גיבוי: הקלדת מספר כשהבוט מחכה לבחירת שיר
        if (userState.has(from) && /^\d+$/.test(text)) {
            const n = parseInt(text, 10);
            if (n >= 1 && n <= config.MAX_RESULTS) return handleSongChoice(sock, from, msg, `song_${n - 1}`);
        }

        if (!text.startsWith('!הורדת-שיר')) return;
        await handleSearch(sock, from, msg, text.replace('!הורדת-שיר', '').trim());
    });
}

module.exports = { registerHandlers };
