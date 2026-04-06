// Smooth scroll effect
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: 'smooth'
        });
    });
});


// Welcome alert
window.onload = function() {
    alert("Welcome to Satish Varma Portfolio 🚀");
};


// Card click animation
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        card.style.background = "#00ffcc";
    });
});