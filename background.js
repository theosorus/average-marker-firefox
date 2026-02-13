// Opens home.html in new tab when extension icon is clicked
browser.action.onClicked.addListener(tab => {
    browser.tabs.create({ url: 'settings.html' });
});

// Receive message from content.js and opens home.html in current tab
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.redirect) {
        browser.tabs.create({ url: browser.runtime.getURL(request.redirect) });
    }
});

// Opens welcoming page on first install
browser.runtime.onInstalled.addListener(({ reason }) => {
    if (reason === 'install') {
        browser.tabs.create({
            url: 'onboarding.html'
        });
    }
});
