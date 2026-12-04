
/* =========================================
   ANCIENT EARTH - MAIN JAVASCRIPT
========================================= */


/* =========================================
   MOBILE NAVIGATION
========================================= */

const navigation = document.querySelector("nav");

const menuButton = document.createElement("button");

menuButton.classList.add("menu-toggle");
menuButton.innerHTML = "☰";
menuButton.setAttribute("aria-label", "Toggle navigation");
menuButton.setAttribute("aria-expanded", "false");

const header = document.querySelector(".header");

if (header && navigation) {

    header.insertBefore(menuButton, navigation);

    menuButton.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("nav-open");

        menuButton.innerHTML = isOpen ? "✕" : "☰";

        menuButton.setAttribute("aria-expanded", isOpen);

    });

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("nav-open");

            menuButton.innerHTML = "☰";

            menuButton.setAttribute("aria-expanded", "false");

        });

    });

}



/* =========================================
   SMOOTH SCROLLING
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            history.replaceState(null, "", this.getAttribute("href"));

        }

    });

});



/* =========================================
   SHOPPING CART
========================================= */

let cart = [];


const cartCount = document.querySelector("#cart-count");


function updateCart() {

    if (cartCount) {

        cartCount.textContent = cart.length;

    }

}


function addToCart(productName, price) {

    cart.push({

        name: productName,

        price: price

    });

    updateCart();

    showNotification(productName + " added to your cart!");

}



/* =========================================
   NOTIFICATION POPUP
========================================= */

function showNotification(message) {

    let notification = document.querySelector(".cart-notification");

    if (!notification) {

        notification = document.createElement("div");

        notification.classList.add("cart-notification");

        notification.setAttribute("role", "status");

        document.body.appendChild(notification);

    }

    notification.textContent = message;

    notification.classList.add("show");

    clearTimeout(notification.hideTimeout);

    notification.hideTimeout = setTimeout(() => {

        notification.classList.remove("show");

    }, 2500);

}



/* =========================================
   PRODUCT BUTTONS
========================================= */

document.querySelectorAll(".product-button:not(:disabled)").forEach(button => {

    button.addEventListener("click", () => {

        const productCard = button.closest(".product-card");

        if (!productCard) return;

        const productName =
            productCard.querySelector("h3")?.textContent.trim() || "Prehistoric plushie";

        const priceText =
            productCard.querySelector(".product-price")?.textContent || "0";

        const price = Number(priceText.replace(/[^0-9.]/g, "")) || 0;

        addToCart(productName, price);

    });

});



/* =========================================
   FOOTER YEAR
========================================= */

const copyright = document.querySelector(".copyright");

if (copyright) {

    copyright.textContent =
        `© ${new Date().getFullYear()} Ancient Earth. All rights reserved.`;

}



/* =========================================
   TIMELINE ACTIVE LINK
========================================= */

const timelineSections = document.querySelectorAll(".era-section");

const timelineLinks = document.querySelectorAll(".timeline-links a");


if ("IntersectionObserver" in window) {

    const timelineObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                timelineLinks.forEach(link => {

                    link.classList.remove("active");

                    if (link.getAttribute("href") === "#" + entry.target.id) {

                        link.classList.add("active");

                    }

                });

            }

        });

    }, {

        rootMargin: "-25% 0px -65% 0px"

    });


    timelineSections.forEach(section => {

        timelineObserver.observe(section);

    });

}



/* =========================================
   WELCOME MESSAGE IN CONSOLE
========================================= */

console.log(
    "%c🦖 Welcome to Ancient Earth!",
    "color: #68764d; font-size: 20px; font-weight: bold;"
);

console.log(
    "%cExploring millions of years of prehistoric history.",
    "color: #9a8058; font-size: 12px;"
);
