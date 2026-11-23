// ====== הגדרות שירבוט ======

module.exports = {
    // מספר הווטסאפ של הבוט (לקוד צימוד בחיבור הראשון)
    MY_WHATSAPP_NUMBER: "972544243320",

    // סולם player clients — יוטיוב חוסם לסירוגין קליינטים שונים (ניסוי SABR / bot-detection).
    // מנסים לפי הסדר עד שאחד מצליח.
    PLAYER_LADDER: [
        'youtube:player_client=ios,android,tv',
        'youtube:player_client=web_creator,default',
        'youtube:player_client=tv',
    ],

    MAX_RESULTS: 10,                 // כמה תוצאות חיפוש להציג
    CHOICE_TTL_MS: 2 * 60 * 1000,    // תוקף בחירה: 2 דקות

    AUTH_DIR: 'baileys_auth_info',
    TEMP_DIR: './temp',
    COOKIES_FILE: './cookies.txt',

    GROUP_INVITE: 'https://chat.whatsapp.com/I9roHQDN0Y06VvDLGd18oj',
};
