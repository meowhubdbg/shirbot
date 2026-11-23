// ====== חיפוש שירים ביוטיוב ======
const yts = require('yt-search');
const config = require('../config');

async function searchSongs(query) {
    const { videos } = await yts(query);
    return videos.slice(0, config.MAX_RESULTS).filter(v => v.seconds > 0);
}

module.exports = { searchSongs };
