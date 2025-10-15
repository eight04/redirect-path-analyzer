let redirectData = {};
const FILTER = {
  urls: ["<all_urls>"],
  types: ["main_frame"]
}

// Listen for web requests and store redirect chain
chrome.webRequest.onBeforeRedirect.addListener(
  (details) => {
    const tabId = details.tabId;
    if (!redirectData[tabId]) {
      redirectData[tabId] = [];
    }
    redirectData[tabId].push({
      url: details.url,
      statusCode: details.statusCode
    });
  },
  FILTER,
  []
);

// Also listen for completed requests
chrome.webRequest.onCompleted.addListener(
  (details) => {
    const tabId = details.tabId;
    if (!redirectData[tabId]) {
      redirectData[tabId] = [];
    }
    redirectData[tabId].push({
      url: details.url,
      statusCode: details.statusCode
    });
  },
  FILTER
);

// Clear data when tab closes
chrome.tabs.onRemoved.addListener((tabId) => {
  delete redirectData[tabId];
});

// Provide data to popup
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === "getRedirectData") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      sendResponse(redirectData[tabs[0].id] || []);
    });
    return true; // async response
  }
});
