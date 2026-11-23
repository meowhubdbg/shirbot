// ====== מצב שיחה (בזיכרון, עם TTL) ======
// userState: jid -> videos[]     (תוצאות החיפוש האחרונות, מחכה לבחירת שיר)
// formatSelectionState: jid -> video (שיר שנבחר, מחכה לבחירת פורמט)

const userState = new Map();
const formatSelectionState = new Map();

function setWithTTL(map, key, value, ttlMs) {
    map.set(key, value);
    setTimeout(() => { if (map.get(key) === value) map.delete(key); }, ttlMs);
}

module.exports = { userState, formatSelectionState, setWithTTL };
