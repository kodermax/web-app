// Utility script to clear Service Worker cache and unregister
// Run this in browser console if you experience issues with SW

async function clearServiceWorkerCache() {
  if ("serviceWorker" in navigator) {
    try {
      // Unregister all service workers
      const registrations = await navigator.serviceWorker.getRegistrations();
      for (const registration of registrations) {
        await registration.unregister();
        console.log("Service Worker unregistered");
      }

      // Clear all caches
      const cacheNames = await caches.keys();
      for (const cacheName of cacheNames) {
        await caches.delete(cacheName);
        console.log("Cache deleted:", cacheName);
      }

      console.log("Service Worker cache cleared successfully");
      // Reload the page to apply changes
      window.location.reload();
    } catch (error) {
      console.error("Error clearing Service Worker cache:", error);
    }
  } else {
    console.log("Service Worker not supported");
  }
}

// Make function available globally
window.clearServiceWorkerCache = clearServiceWorkerCache;
