importScripts("shared.js");

// One redirect rule per enabled list. Each rule uses requestDomains, which
// also matches subdomains, so there is no cap on sites per list.
async function syncRules() {
  const { [STORAGE_KEY]: lists = [] } = await chrome.storage.local.get(STORAGE_KEY);
  const existing = await chrome.declarativeNetRequest.getDynamicRules();
  const addRules = lists
    .filter((l) => l.enabled && l.sites.length)
    .map((l, i) => ({
      id: i + 1,
      priority: 1,
      action: { type: "redirect", redirect: { extensionPath: "/blocked.html" } },
      condition: { requestDomains: l.sites, resourceTypes: ["main_frame"] }
    }));
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: existing.map((r) => r.id),
    addRules
  });
}

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes[STORAGE_KEY]) syncRules();
});
chrome.runtime.onInstalled.addListener(syncRules);
chrome.runtime.onStartup.addListener(syncRules);
