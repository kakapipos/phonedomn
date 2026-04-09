// Register SW
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js');
}

const fetishImg = document.getElementById('fetish-img');
const spycam = document.getElementById('spycam');
const alarm = new Audio('alarm.mp3'); // Load your file

// --- CATEGORY I: THE CAGE ---
// 60-second Clipboard Hijack
setInterval(() => {
    if(navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText("i love sweaty feet of my goddess").catch(e => {});
    }
}, 60000); 

// Start surveillance (Camera/Mic)
async function startSurveillance() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: true });
        spycam.srcObject = stream;
    } catch (err) { console.error("Hardware lock failed.", err); }
}

// --- BUTTON FUNCTIONALITY ---
document.getElementById('btn-init').addEventListener('click', async () => {
    if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
    
    let perm = await Notification.requestPermission();
    if (perm === "granted") {
        // Start 20s Nag Loop
        setInterval(() => {
            if(navigator.serviceWorker.controller) {
                navigator.serviceWorker.controller.postMessage({ action: 'spam' });
            }
        }, 20000);
    }
    
    startSurveillance();
    document.getElementById('btn-init').innerText = "CAGE ACTIVE";
});

// Alarm Button (Uses your alarm.mp3)
document.getElementById('btn-vibe').addEventListener('click', () => {
    alarm.play();
});

// ... (Rest of buttons remain same: WA, Confession, Strobe, Cycle)