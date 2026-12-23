const { cmd } = require('../lib/command');
const fs = require('fs');
const path = require('path');

cmd({
    pattern: "ttbanner",
    alias: ["ttb"],
    desc: "Envoie un template TikTok au hasard",
    category: "fun",
    react: "🎬",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => {
    try {
        const dossier = path.join(__dirname, '../media/ttbanner');
        if (!fs.existsSync(dossier)) return reply('Aucun template pour le moment.');
        const videos = fs.readdirSync(dossier).filter(f => f.endsWith('.mp4'));
        if (!videos.length) return reply('Aucun template pour le moment.');
        const choix = videos[Math.floor(Math.random() * videos.length)];
        await conn.sendMessage(from, {
            video: fs.readFileSync(path.join(dossier, choix)),
            caption: 'TikTok Template',
            mimetype: 'video/mp4'
        }, { quoted: mek });
    } catch (e) {
        reply('Erreur : ' + e.message);
    }
});
