// ====== שירבוט — נקודת כניסה ======
// פלואו: !הורדת-שיר <שם> → רשימת 10 תוצאות → בחירת שיר → כפתורי פורמט → הורדה ושליחה

const fs = require('fs');
const config = require('./src/config');
const { ensureYtDlp } = require('./src/youtube/download');
const { start } = require('./src/bot');

async function main() {
    if (!fs.existsSync(config.TEMP_DIR)) fs.mkdirSync(config.TEMP_DIR);
    if (!fs.existsSync(config.COOKIES_FILE)) {
        console.log('שים לב: cookies.txt לא נמצא — מוריד בלי קוקיז.');
    }
    await ensureYtDlp();
    await start();
}

main().catch((error) => {
    console.error('שגיאה קריטית במהלך האתחול:', error);
    process.exit(1);
});
