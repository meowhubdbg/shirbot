// ====== הורדת MP3 מיוטיוב (yt-dlp עם סולם player clients) ======
const fs = require('fs');
const path = require('path');
const YTDlpWrap = require('yt-dlp-wrap').default;
const config = require('../config');

// הבינארי יושב בשורש הפרויקט
const ytDlpBinaryPath = path.resolve(__dirname, '..', '..', 'yt-dlp');
let ytDlpWrap;

async function ensureYtDlp() {
    if (!fs.existsSync(ytDlpBinaryPath)) {
        console.log('קובץ yt-dlp לא נמצא, מוריד מ-GitHub...');
        await YTDlpWrap.downloadFromGithub(ytDlpBinaryPath);
        fs.chmodSync(ytDlpBinaryPath, '755');
        console.log('ההורדה הושלמה.');
    } else {
        // יוטיוב שובר תאימות לעיתים קרובות — מעדכן כל הפעלה
        console.log('מעדכן yt-dlp לגרסה אחרונה...');
        try {
            await new YTDlpWrap(ytDlpBinaryPath).execPromise(['-U']);
            console.log('yt-dlp עודכן.');
        } catch {
            console.log('עדכון yt-dlp נכשל, ממשיך עם הגרסה הקיימת.');
        }
    }
    ytDlpWrap = new YTDlpWrap(ytDlpBinaryPath);
    console.log('yt-dlp-wrap אותחל בהצלחה.');
}

// מוריד MP3 עם סולם ה-player clients; מחזיר נתיב לקובץ. זורק שגיאה אם הכל נכשל.
async function downloadMp3(video) {
    const filePath = path.join(config.TEMP_DIR, `${Date.now()}.mp3`);
    const cookiesArgs = fs.existsSync(config.COOKIES_FILE) ? ['--cookies', config.COOKIES_FILE] : [];
    let lastError = null;
    for (const playerArgs of config.PLAYER_LADDER) {
        try {
            await ytDlpWrap.execPromise([
                video.url, '-f', 'bestaudio', '--audio-format', 'mp3',
                '-o', filePath, '--extractor-args', playerArgs,
                ...cookiesArgs,
            ]);
            return filePath;
        } catch (e) {
            lastError = e;
            console.log(`הורדה נכשלה עם ${playerArgs}, מנסה קליינט הבא...`);
        }
    }
    throw lastError;
}

module.exports = { ensureYtDlp, downloadMp3 };
