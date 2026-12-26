// ================= SITE ROOT (WORKS AT / OR /v2/ SUBFOLDER) =================
const _currentScriptSrc = document.currentScript ? document.currentScript.src : '';
const siteRoot = _currentScriptSrc ? new URL('../', _currentScriptSrc).pathname : '/';
const basePath = siteRoot + 'pages/';

function prefixRootUrls(rootEl) {
    if (siteRoot === '/' || !rootEl) return;
    rootEl.querySelectorAll('[src^="/"], [href^="/"]').forEach(el => {
        ['src', 'href'].forEach(attr => {
            const val = el.getAttribute(attr);
            if (val && val.startsWith('/') && !val.startsWith('//') && !val.startsWith(siteRoot)) {
                el.setAttribute(attr, siteRoot + val.slice(1));
            }
        });
    });
}

// ================= FAVICON (ALL PAGES) =================
(function ensureFavicons() {
    if (document.querySelector('link[rel="icon"]')) return;
    const icons = [
        { rel: 'icon', type: 'image/x-icon', href: siteRoot + 'favicon.ico' },
        { rel: 'icon', type: 'image/webp', sizes: '260x260', href: siteRoot + 'images/tgs-logo-260x260px-1-1.webp' },
        { rel: 'apple-touch-icon', href: siteRoot + 'images/tgs-logo-260x260px-1-1.webp' }
    ];
    icons.forEach(cfg => {
        const link = document.createElement('link');
        Object.entries(cfg).forEach(([k, v]) => link.setAttribute(k, v));
        document.head.appendChild(link);
    });
})();

prefixRootUrls(document.body);

const headerEl = document.getElementById('header');
const footerEl = document.getElementById('footer');

// ================= HEADER + FOOTER (PARALLEL FAST LOAD) =================
Promise.all([
    fetch(basePath + 'header.html').then(res => res.text()),
    fetch(basePath + 'footer.html').then(res => res.text())
]).then(([headerData, footerData]) => {

    if (headerEl) {
        headerEl.innerHTML = headerData;
        prefixRootUrls(headerEl);
    }
    if (footerEl) {
        footerEl.innerHTML = footerData;
        prefixRootUrls(footerEl);
    }

    initMenu(); // after header inject
});


// ================= CHATBOT =================

// 🔥 container create
const chatbotDiv = document.createElement("div");
chatbotDiv.id = "chatbot";
document.body.appendChild(chatbotDiv);

// load chatbot HTML first
// fetch(basePath + 'chat-widget.html')
// .then(res => res.text())
// .then(data => {
//     chatbotDiv.innerHTML = data;

//     // 🔥 AFTER HTML → load JS (fixes your bug)
//     const chatbotScript = document.createElement("script");
//     chatbotScript.src = "/js/chatbot.js";
//     document.body.appendChild(chatbotScript);
// });

fetch(basePath + 'chat-widget.html')
.then(res => res.text())
.then(data => {
    chatbotDiv.innerHTML = data;
    prefixRootUrls(chatbotDiv);

    const chatbotScript = document.createElement("script");
    chatbotScript.src = siteRoot + "js/chatbot.js";
    chatbotScript.defer = true;
    document.body.appendChild(chatbotScript);
});


// 🔥 CSS (non-blocking)
const chatbotCSS = document.createElement("link");
chatbotCSS.rel = "stylesheet";
chatbotCSS.href = siteRoot + "css/style.css";
chatbotCSS.media = "print";
chatbotCSS.onload = () => chatbotCSS.media = "all";
document.head.appendChild(chatbotCSS);


// ================= SCROLL =================
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}


// ================= MENU =================
function initMenu() {
    const menuBtn = document.getElementById("menuBtn");
    const panelMenu = document.getElementById("panelMenu");

    if (!menuBtn || !panelMenu) return;

    menuBtn.onclick = function () {
        panelMenu.classList.toggle("show");
    };

    document.querySelectorAll(".has-submenu > a").forEach(function(link) {
        link.addEventListener("click", function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();

                const parent = this.parentElement;

                if (parent.classList.contains("open")) {
                    parent.classList.remove("open");
                    return;
                }

                document.querySelectorAll(".has-submenu").forEach(function(item) {
                    if (!item.contains(parent)) {
                        item.classList.remove("open");
                    }
                });

                parent.classList.add("open");
            }
        });
    });

    document.addEventListener("click", function(e) {
        if (!panelMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            panelMenu.classList.remove("show");

            document.querySelectorAll(".has-submenu").forEach(function(item) {
                item.classList.remove("open");
            });
        }
    });
}