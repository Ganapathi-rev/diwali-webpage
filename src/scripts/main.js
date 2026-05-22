// This file contains the JavaScript code for the Diwali-themed webpage.
// It handles interactive elements, animations, or dynamic content related to the Diwali celebration.

document.addEventListener('DOMContentLoaded', () => {
    const greetingElement = document.getElementById('greeting');
    const currentDate = new Date();
    const diwaliDate = new Date(currentDate.getFullYear(), 10, 12); // Example: Diwali on November 12, 2023

    if (currentDate.toDateString() === diwaliDate.toDateString()) {
        greetingElement.innerText = "Happy Diwali!";
        greetingElement.style.color = "gold";
        greetingElement.style.fontSize = "2em";
        greetingElement.style.textAlign = "center";
        greetingElement.style.marginTop = "20px";
    } else {
        greetingElement.innerText = "Welcome to the Diwali Celebration!";
    }

    const lights = document.querySelectorAll('.light');
    lights.forEach(light => {
        light.addEventListener('click', () => {
            light.classList.toggle('lit');
        });
    });
});