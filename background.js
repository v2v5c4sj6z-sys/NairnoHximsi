/* NairnoHximsi — Cases Filter | © 2026 NairnoHximsi. All rights reserved. */
// Admin build: the owner's copy must remain usable even if GitHub is offline.
// User licenses are checked by the separate USER build.
function enableAdmin() {
  chrome.storage.local.set({
    nzControl: {
      enabled: true,
      message: "NairnoHximsi admin access.",
      checkedAt: Date.now(),
      role: "admin",
      licenseId: "admin"
    }
  });
}
chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.clear("nzCheck");
  enableAdmin();
});
chrome.runtime.onStartup.addListener(enableAdmin);
// Keep admin access enabled if Chrome restarts the service worker.
chrome.runtime.onMessage.addListener((message) => {
  if (message && message.type === "NZ_ADMIN_STATUS") enableAdmin();
});
