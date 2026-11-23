// ====== זיהוי id של בחירה מתוך תשובה (כפתור/רשימה) ======
// לחיצה על quick_reply מגיעה בחלק מהלקוחות כ-templateButtonReplyMessage
// (עם ה-id ב-selectedId) ולא כ-interactiveResponseMessage.
const { getButtonReplyId, getListReplyId } = require('baileys-buttons');

function findChoiceId(message, prefix) {
    try { const b = getButtonReplyId(message); if (b && b.startsWith(prefix)) return b; } catch {}
    try { const r = getListReplyId(message); if (r && r.startsWith(prefix)) return r; } catch {}
    try {
        const t = message?.templateButtonReplyMessage?.selectedId;
        if (t && t.startsWith(prefix)) return t;
    } catch {}
    try {
        const resp = message?.interactiveResponseMessage?.nativeFlowResponseMessage
            || message?.interactiveResponseMessage?.singleSelectReply
            || message?.buttonsResponseMessage
            || message?.listResponseMessage?.singleSelectReply;
        const m = JSON.stringify(resp || {}).match(new RegExp(prefix + '[a-z0-9_]+', 'i'));
        if (m) return m[0];
    } catch {}
    return null;
}

module.exports = { findChoiceId };
