// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Add to Cart
const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(button => {
    button.addEventListener("click", () => {
        const productName =
            button.parentElement.querySelector("h3").textContent;

        alert(productName + " added to your cart! ♡");
    });
});

// Newsletter
const newsletterForm =
    document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    alert("Thank you for subscribing to Glowora! ♡");

    newsletterForm.reset();
});