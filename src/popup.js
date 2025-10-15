document.addEventListener("DOMContentLoaded", () => {
    chrome.runtime.sendMessage({ action: "getRedirectData" }, (data) => {
      const container = document.getElementById("redirectChain");
      if (!data || data.length === 0) {
        container.innerHTML = "<p>No redirects detected for this page.</p>";
        return;
      }
  
      container.innerHTML = "";
      data.forEach((entry, index) => {
        const p = document.createElement("p");
        p.innerHTML = `<b>Step ${index + 1}:</b> [${entry.statusCode}] ${entry.url}`;
        container.appendChild(p);
      });
    });
  });
  