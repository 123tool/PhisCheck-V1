// PhisCheck - Phising Monitor Console Engine
document.addEventListener("DOMContentLoaded", () => {
    const terminalLog = document.getElementById("terminal-log");
    const terminalInput = document.getElementById("terminal-input");
    const graphContainer = document.getElementById("graph-container");
    const clockEl = document.getElementById("terminal-clock");

    // Live Metrics DOM Elements
    const statDomains = document.getElementById("stat-domains");
    const statThreats = document.getElementById("stat-threats");
    const statLinks = document.getElementById("stat-links");
    const statLoad = document.getElementById("stat-load");

    // Application State
    let counts = { domains: 1420, threats: 42, links: 84912, load: 24.5 };
    const keywords = ["paypal", "bca", "bri", "mandiri", "tokopedia", "facebook", "google", "saweria"];
    const tlds = [".com", ".id", ".net", ".xyz", ".info", "-secure-login.xyz", ".co.id"];

    // 1. Clock Tracker
    function updateClock() {
        const now = new Date();
        clockEl.textContent = `SYS_TIME: ${now.toISOString().replace('T', ' ').substring(0, 19)} UTC`;
    }
    setInterval(updateClock, 1000);

    // 2. Dynamic Hardware Graph Generator
    function initGraph() {
        graphContainer.innerHTML = '';
        for (let i = 0; i < 45; i++) {
            const bar = document.createElement("div");
            bar.className = "bg-[#33ff33]/40 flex-1 transition-all duration-300";
            bar.style.height = `${Math.floor(Math.random() * 80) + 20}%`;
            graphContainer.appendChild(bar);
        }
    }
    
    function updateGraph() {
        const bars = graphContainer.children;
        if (bars.length === 0) return;
        for (let i = 0; i < bars.length; i++) {
            // Geser nilai tinggi ke kiri secara berkala
            if (i < bars.length - 1) {
                bars[i].style.height = bars[i+1].style.height;
            } else {
                bars[i].style.height = `${Math.floor(Math.random() * 80) + 20}%`;
            }
        }
    }
    initGraph();
    setInterval(updateGraph, 150);

    // 3. Logger System
    function logToTerminal(message, type = "info") {
        const entry = document.createElement("div");
        const timestamp = new Date().toLocaleTimeString();
        entry.className = `log-entry log-${type}`;
        entry.innerHTML = `[${timestamp}] <span class="text-[#33ff33]/50">&gt;&gt;</span> ${message}`;
        
        terminalLog.appendChild(entry);
        terminalLog.scrollTop = terminalLog.scrollHeight;

        // Batasi baris log agar ram memori lancar
        if (terminalLog.children.length > 100) {
            terminalLog.removeChild(terminalLog.firstChild);
        }
    }

    // 4. Automated Cyber Attack Simulation Feed (Certstream/Opensquat simulation)
    function simulateLiveFeeds() {
        // Update metrik secara dinamis
        counts.links += Math.floor(Math.random() * 3) + 1;
        counts.load = (20 + Math.random() * 15).toFixed(1);
        statLinks.textContent = counts.links.toLocaleString();
        statLoad.textContent = `${counts.load} Mbps`;

        const rand = Math.random();
        
        if (rand < 0.15) {
            // Trigger Phishing/Suspicious Domain Detected
            const keyword = keywords[Math.floor(Math.random() * keywords.length)];
            const tld = tlds[Math.floor(Math.random() * tlds.length)];
            const prefixes = ["secure-", "login-", "verify-", "akun-", ""];
            const domain = prefixes[Math.floor(Math.random() * prefixes.length)] + keyword + tld;
            
            counts.threats++;
            statThreats.textContent = counts.threats;
            
            logToTerminal(`ALERT: Suspicious Domain Generated -> ${domain} [Target: ${keyword.toUpperCase()}]`, "danger");
        } else if (rand < 0.5) {
            // Safe network certificate logs
            const safeDomains = ["api.cloudflare.com", "github.com", "shopee.co.id", "aws.amazon.internal", "google.com"];
            const domain = safeDomains[Math.floor(Math.random() * safeDomains.length)];
            logToTerminal(`CertStream: Verified SSL Handshake for ${domain}`, "info");
        } else {
            // Routine scan updates
            logToTerminal(`Opensquat: Scanning address variant tables... OK`, "success");
        }

        // Interval acak antara 800ms sampai 2.5 detik agar terlihat real
        setTimeout(simulateLiveFeeds, Math.random() * 1700 + 800);
    }
    
    // Mulai simulasi logger internal awal
    logToTerminal("Initializing PhisCheck Network Core Component...", "success");
    logToTerminal("Establishing SSL Websocket connection to Certstream Pipeline...", "success");
    logToTerminal("Syncing local database lookup with Opensquat threat repository...", "info");
    setTimeout(simulateLiveFeeds, 1500);

    // 5. Command Line Terminal Input Handler
    terminalInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const commandText = terminalInput.value.trim();
            terminalInput.value = ""; // Bersihkan kolom input setelah enter

            if (!commandText) return;

            // Cetak ulang perintah yang diketik user ke dalam log terminal
            logToTerminal(`<span class="text-white">root# ${commandText}</span>`, "info");

            const args = commandText.split(" ");
            const cmd = args[0].toLowerCase();

            switch(cmd) {
                case "help":
                    logToTerminal("=== AVAILABLE COMMAND INTERFACE ===", "success");
                    logToTerminal("help               - Menampilkan menu panduan parameter command ini.", "info");
                    logToTerminal("clear              - Menyeka dan membersihkan log output terminal.", "info");
                    logToTerminal("stats              - Menampilkan rangkuman status metrik memori target.", "info");
                    logToTerminal("analyze &lt;domain&gt; - Melakukan investigasi kesamaan string typosquatting domain.", "info");
                    break;
                case "clear":
                    terminalLog.innerHTML = "";
                    logToTerminal("Terminal console logs wiped clean.", "success");
                    break;
                case "stats":
                    logToTerminal(`[SYSTEM STATS] Monitored: ${counts.domains} | Threats Caught: ${counts.threats} | Links Evaluated: ${counts.links}`, "success");
                    break;
                case "analyze":
                    if (!args[1]) {
                        logToTerminal("ERROR: Argumen domain tidak ditemukan. Contoh: analyze paypal-security.id", "warning");
                    } else {
                        const targetDomain = args[1].toLowerCase();
                        logToTerminal(`Executing heuristics calculations on ${targetDomain}...`, "info");
                        
                        setTimeout(() => {
                            let matched = false;
                            for (let kw of keywords) {
                                if (targetDomain.includes(kw)) {
                                    logToTerminal(`MATCH FOUND: Domain ${targetDomain} terindikasi meniru brand ${kw.toUpperCase()}! [HIGH RISK]`, "danger");
                                    matched = true;
                                    break;
                                }
                            }
                            if (!matched) {
                                logToTerminal(`Analysis complete for ${targetDomain}. No targeted malicious footprint patterns found. [LOW RISK]`, "success");
                            }
                        }, 800);
                    }
                    break;
                default:
                    logToTerminal(`bash: command not found: ${cmd}. Ketik 'help' untuk daftar opsi perintah.`, "warning");
            }
        }
    });
});
