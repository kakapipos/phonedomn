self.addEventListener('install', (e) => {
    self.skipWaiting();
    // Pre-cache the Sentinel image
    e.waitUntil(caches.open('v1').then(c => c.add('feet3.png')));
});

self.addEventListener('message', (event) => {
    if (event.data && event.data.action === 'spam') {
        self.registration.showNotification("Foot Worship App", {
            body: "Your goddess is watching. Look at the soles.",
            icon: 'feet3.png', // The Lockscreen Sentinel
            badge: 'feet3.png',
            requireInteraction: true,
            priority: 'max',
            visibility: 'public' // Crucial for Android lockscreen
        });
    }
});