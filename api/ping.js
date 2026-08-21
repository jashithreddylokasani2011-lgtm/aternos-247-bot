const mineflayer = require('mineflayer');

export default function handler(req, res) {
    console.log("Vercel Cron Triggered: Resuming Aternos...");

    const bot = mineflayer.createBot({
        host: 'jashithmc.aternos.me', // <-- Change to your Aternos IP
        port: 50833,                      // <-- Change to your 5-digit Aternos Port
        username: 'Vercel_AFK_Bot',
        version: false                    
    });

    bot.on('spawn', () => {
        console.log('Bot logged in successfully! Timer reset.');
        
        // Disconnect cleanly before hitting Vercel's time limit
        setTimeout(() => {
            bot.quit();
            return res.status(200).json({ success: true, message: "Aternos kept alive." });
        }, 3000); 
    });

    bot.on('error', (err) => {
        console.log("Minecraft Bot Error:", err);
        return res.status(500).json({ success: false, error: err.message });
    });

    bot.on('end', () => {
        console.log("Bot disconnected.");
    });
}
