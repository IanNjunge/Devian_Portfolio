//Load DOM elements first then run logic
window.addEventListener('DOMContentLoaded', () => {

//AUDIO EFFECTS
//Ambient sound logic
const ambientSound = document.getElementById('ambient-sound');
const soundToggle = document.getElementById('sound-toggle');
let isPlaying = false;

// Function to toggle sound playback
function toggleSound() {
    if (isPlaying) {
        ambientSound.pause();
        soundToggle.textContent = '🔇 Play Sound';
    } else {
        ambientSound.play();
        soundToggle.textContent = '🔊 Pause Sound'; //TODO: Animate the button
    }
    
// Update playing state
isPlaying = !isPlaying; 
}

// Play sound on button click
soundToggle.addEventListener('click', toggleSound); 

//VISUAL EFFECTS
// Ambient cursor glow logic
const cursorGlow = document.querySelector('.cursor-glow');

// Function to update cursor glow position
document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
})






});



