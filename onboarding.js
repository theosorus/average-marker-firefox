// Init the settings inputs from storage
function initSettings() {
    browser.storage.sync.get('siteUrl').then(data => {
        document.getElementById('siteUrl').value = data.siteUrl;
    });

    browser.storage.sync.get('theme').then(data => {
        document.getElementById(data.theme).checked = true;
    });
}

// Setup the event listeners for the settings inputs
function initListeners() {
    // Site URL
    document.getElementById('siteUrl').onchange = function () {
        browser.storage.sync.set({ siteUrl: this.value });
    };
    // Theme
    document.getElementById('dark').onchange = () => {
        browser.storage.sync.set({ theme: 'dark' });
        location.reload();
    };
    document.getElementById('light').onchange = () => {
        browser.storage.sync.set({ theme: 'light' });
        location.reload();
    };
    document.getElementById('futuristic').onchange = () => {
        browser.storage.sync.set({ theme: 'futuristic' });
        location.reload();
    };
    document.getElementById('retrowave').onchange = () => {
        browser.storage.sync.set({ theme: 'retrowave' });
        location.reload();
    };
    document.getElementById('aurora').onchange = () => {
        browser.storage.sync.set({ theme: 'aurora' });
        location.reload();
    };
    document.getElementById('cosmos').onchange = () => {
        browser.storage.sync.set({ theme: 'cosmos' });
        location.reload();
    };
    document.getElementById('neoncity').onchange = () => {
        browser.storage.sync.set({ theme: 'neoncity' });
        location.reload();
    };
}

// Init other things
function initSite() {
    // Theme
    browser.storage.sync.get('theme').then(data => {
        if (data.theme === 'futuristic') {
            document.body.setAttribute('data-bs-theme', 'dark');
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = browser.runtime.getURL('themes/futuristic.css');
            document.head.appendChild(link);
        } else if (data.theme === 'retrowave') {
            document.body.setAttribute('data-bs-theme', 'dark');
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = browser.runtime.getURL('themes/retrowave.css');
            document.head.appendChild(link);
        } else if (data.theme === 'aurora') {
            document.body.setAttribute('data-bs-theme', 'dark');
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = browser.runtime.getURL('themes/aurora.css');
            document.head.appendChild(link);
        } else if (data.theme === 'cosmos') {
            document.body.setAttribute('data-bs-theme', 'dark');
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = browser.runtime.getURL('themes/cosmos.css');
            document.head.appendChild(link);
        } else if (data.theme === 'neoncity') {
            document.body.setAttribute('data-bs-theme', 'dark');
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = browser.runtime.getURL('themes/neoncity.css');
            document.head.appendChild(link);
        } else {
            document.body.setAttribute('data-bs-theme', data.theme);
        }
    });
}

initLocalStorage().then(() => {
    initSettings();
    initListeners();
    initSite();
});
