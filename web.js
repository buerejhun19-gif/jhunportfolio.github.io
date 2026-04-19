let name = "JHUN ALVIMER";  // You can change this to any name you want to animate
let index = 0;
let isDeleting = false;
let speed = 150; // Typing speed
let deleteSpeed = 50; // Deleting speed
const typingElement = document.getElementById("typing-text");

function typeAndDeleteName() {
  if (!isDeleting) {
    if (index < name.length) {
      typingElement.innerHTML += name.charAt(index);
      index++;
      setTimeout(typeAndDeleteName, speed); // Type one character at a time
    } else {
      // Once the name is fully typed, start deleting it
      isDeleting = true;
      setTimeout(typeAndDeleteName, 1000); // Wait before starting to delete
    }
  } else {
    if (index > 0) {
      // Delete one character at a time
      typingElement.innerHTML = name.substring(0, index - 1);
      index--;
      setTimeout(typeAndDeleteName, deleteSpeed); // Deleting speed
    } else {
      // Once the name is fully deleted, restart the typing process
      isDeleting = false;
      setTimeout(typeAndDeleteName, 500); // Wait before typing again
    }
  }
}

// Start the typing animation when the page loads
window.onload = typeAndDeleteName;

// Slide-up animation with Intersection Observer
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-slide-up');
    animatedElements.forEach(el => observer.observe(el));
});
