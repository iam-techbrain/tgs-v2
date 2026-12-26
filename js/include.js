// ================= BASE PATH =================
const basePath = '/pages/';

const headerEl = document.getElementById('header');
const footerEl = document.getElementById('footer');

// ================= HEADER + FOOTER (PARALLEL FAST LOAD) =================
Promise.all([
    fetch(basePath + 'header.html').then(res => res.text()),
    fetch(basePath + 'footer.html').then(res => res.text())
]).then(([headerData, footerData]) => {

    if (headerEl) headerEl.innerHTML = headerData;
    if (footerEl) footerEl.innerHTML = footerData;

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

    const chatbotScript = document.createElement("script");
    chatbotScript.src = "/js/chatbot.js";
    chatbotScript.defer = true;
    document.body.appendChild(chatbotScript);
});


// 🔥 CSS (non-blocking)
const chatbotCSS = document.createElement("link");
chatbotCSS.rel = "stylesheet";
chatbotCSS.href = "/css/style.css";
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