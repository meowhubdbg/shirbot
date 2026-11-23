# שירבוט 🎶

בוט וואטסאפ להורדת שירים מיוטיוב, מבוסס [Baileys](https://github.com/WhiskeySockets/Baileys).

## פלואו

```
!הורדת-שיר <שם>  →  רשימת 10 תוצאות  →  בחירת שיר  →  כפתורי פורמט  →  הורדה ושליחה
```

- בחירת שיר: תפריט רשימה (`sendList` — עובד גם ב-iOS)
- בחירת פורמט: כפתורים (`sendButtons`) — 🎵 קובץ שמע / 🎤 הודעה קולית / 📄 כמסמך
- אפשר גם להקליד מספר/מילה במקום ללחוץ (גיבוי)

## הרצה

```bash
npm install
node index.js
```

בחיבור הראשון תתבקש להזין קוד צימוד (מופיע בטרמינל):
בטלפון — מכשירים מקושרים ← קישור מכשיר ← קישור באמצעות מספר טלפון.

הבינארי `yt-dlp` יורד/מתעדכן אוטומטית בכל הפעלה.
`cookies.txt` אופציונלי — אם קיים, משמש להורדה; אם לא, הבוט משתמש ב-player clients חלופיים.

## מבנה

```
├── index.js          ← נקודת כניסה
├── package.json
└── src/
    ├── config.js         ← כל ההגדרות
    ├── state.js          ← מצב שיחה עם TTL
    ├── bot.js            ← הרצה וחיבור מחדש
    ├── connection.js     ← חיבור Baileys + קוד צימוד
    ├── youtube/
    │   ├── search.js     ← חיפוש (yt-search)
    │   └── download.js   ← yt-dlp + סולם clients
    ├── menus/
    │   ├── songMenu.js   ← רשימת שירים (sendList)
    │   └── formatMenu.js ← כפתורי פורמט (sendButtons)
    └── handlers/
        ├── router.js        ← ניתוב הודעות נכנסות
        ├── choiceParser.js  ← זיהוי id מלחיצה/בחירה
        ├── search.js        ← שלב 1: חיפוש
        ├── songChoice.js    ← שלב 2: בחירת שיר
        └── formatChoice.js  ← שלב 3: הורדה ושליחה
```

## הערות

- המאגר פרטי; `baileys_auth_info/` ו-`cookies.txt` ב-`.gitignore` — לא מעלים סשנים לגיט.
- בטלפון (Termux) מומלץ להריץ `termux-wake-lock` לפני ההפעלה כדי שאנדרואיד לא ירדים את החיבור.
