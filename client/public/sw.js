const CACHE_NAME = 'psylen-cache-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/static/css/main.css',
  '/static/js/main.js',
  '/manifest.json'
];

const API_CACHE_NAME = 'psylen-api-cache-v1';
const API_URLS = [
  '/api/journal',
  '/api/activity-sessions',
  '/api/drawings',
  '/api/user-progress'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('Service Worker: Install event');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .catch((error) => {
        console.error('Service Worker: Failed to cache static assets', error);
      })
  );
  
  // Force the waiting service worker to become the active service worker
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activate event');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME && cacheName !== API_CACHE_NAME) {
              console.log('Service Worker: Deleting old cache', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
  );
  
  // Take control of all clients immediately
  self.clients.claim();
});

// Fetch event - implement cache strategies
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Handle API requests with network-first strategy
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(handleApiRequest(request));
    return;
  }
  
  // Handle static assets with cache-first strategy
  if (request.method === 'GET') {
    event.respondWith(handleStaticAssets(request));
    return;
  }
});

// Network-first strategy for API requests
async function handleApiRequest(request) {
  const cache = await caches.open(API_CACHE_NAME);
  
  try {
    // Try network first
    const networkResponse = await fetch(request);
    
    // If successful, update cache and return response
    if (networkResponse.ok) {
      const responseClone = networkResponse.clone();
      await cache.put(request, responseClone);
    }
    
    return networkResponse;
  } catch (error) {
    console.log('Service Worker: Network failed, trying cache', error);
    
    // If network fails, try cache
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
      console.log('Service Worker: Serving from cache');
      return cachedResponse;
    }
    
    // If no cache, return offline response
    return new Response(
      JSON.stringify({
        message: 'You are offline. Some features may not be available.',
        offline: true
      }),
      {
        status: 503,
        statusText: 'Service Unavailable',
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  }
}

// Cache-first strategy for static assets
async function handleStaticAssets(request) {
  const cache = await caches.open(CACHE_NAME);
  
  // Try cache first
  const cachedResponse = await cache.match(request);
  if (cachedResponse) {
    console.log('Service Worker: Serving static asset from cache');
    return cachedResponse;
  }
  
  try {
    // If not in cache, try network
    const networkResponse = await fetch(request);
    
    // Cache the response for future use
    if (networkResponse.ok) {
      const responseClone = networkResponse.clone();
      await cache.put(request, responseClone);
    }
    
    return networkResponse;
  } catch (error) {
    console.log('Service Worker: Failed to fetch static asset', error);
    
    // For navigation requests, return cached index.html
    if (request.mode === 'navigate') {
      const cachedIndex = await cache.match('/index.html');
      if (cachedIndex) {
        return cachedIndex;
      }
    }
    
    // Return a fallback response
    return new Response('Offline - Content not available', {
      status: 503,
      statusText: 'Service Unavailable'
    });
  }
}

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  console.log('Service Worker: Background sync event', event.tag);
  
  if (event.tag === 'journal-sync') {
    event.waitUntil(syncJournalEntries());
  } else if (event.tag === 'activity-sync') {
    event.waitUntil(syncActivitySessions());
  } else if (event.tag === 'drawing-sync') {
    event.waitUntil(syncDrawings());
  }
});

// Sync offline journal entries when back online
async function syncJournalEntries() {
  try {
    const offlineEntries = await getOfflineData('journal-entries');
    
    for (const entry of offlineEntries) {
      await fetch('/api/journal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(entry)
      });
    }
    
    // Clear offline storage after successful sync
    await clearOfflineData('journal-entries');
    console.log('Service Worker: Journal entries synced successfully');
  } catch (error) {
    console.error('Service Worker: Failed to sync journal entries', error);
  }
}

// Sync offline activity sessions when back online
async function syncActivitySessions() {
  try {
    const offlineSessions = await getOfflineData('activity-sessions');
    
    for (const session of offlineSessions) {
      await fetch('/api/activity-sessions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(session)
      });
    }
    
    await clearOfflineData('activity-sessions');
    console.log('Service Worker: Activity sessions synced successfully');
  } catch (error) {
    console.error('Service Worker: Failed to sync activity sessions', error);
  }
}

// Sync offline drawings when back online
async function syncDrawings() {
  try {
    const offlineDrawings = await getOfflineData('drawings');
    
    for (const drawing of offlineDrawings) {
      await fetch('/api/drawings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(drawing)
      });
    }
    
    await clearOfflineData('drawings');
    console.log('Service Worker: Drawings synced successfully');
  } catch (error) {
    console.error('Service Worker: Failed to sync drawings', error);
  }
}

// Helper functions for offline data management
async function getOfflineData(key) {
  const cache = await caches.open('psylen-offline-data');
  const response = await cache.match(`/offline/${key}`);
  
  if (response) {
    return await response.json();
  }
  
  return [];
}

async function clearOfflineData(key) {
  const cache = await caches.open('psylen-offline-data');
  await cache.delete(`/offline/${key}`);
}

// Handle push notifications (for future implementation)
self.addEventListener('push', (event) => {
  console.log('Service Worker: Push event received');
  
  const options = {
    body: 'Time for your mindfulness session!',
    icon: '/manifest-icon-192.png',
    badge: '/manifest-icon-192.png',
    vibrate: [200, 100, 200],
    data: {
      url: '/'
    },
    actions: [
      {
        action: 'open',
        title: 'Open Psylen'
      },
      {
        action: 'dismiss',
        title: 'Dismiss'
      }
    ]
  };
  
  event.waitUntil(
    self.registration.showNotification('Psylen Mindfulness Reminder', options)
  );
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  console.log('Service Worker: Notification click event');
  
  event.notification.close();
  
  if (event.action === 'open') {
    event.waitUntil(
      clients.openWindow(event.notification.data.url || '/')
    );
  }
});
