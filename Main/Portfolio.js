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

//Seamless looping logic for ambient sound
const fadeTime = 0.8;
const normalVolume = 0.3;

ambientSound.addEventListener('timeupdate', () => {
    const timeLeft = ambientSound.duration -ambientSound.currentTime;

    if (timeLeft <= fadeTime) {
        ambientSound.volume = Math.max(normalVolume * (timeLeft / fadeTime), 0);
    }

     // Fade back in as we move away from the start
    if (ambientSound.currentTime <= fadeTime) {
        ambientSound.volume = 
        Math.min(normalVolume * (ambientSound.currentTime / fadeTime), normalVolume);
    }
});


//VISUAL EFFECTS
// Ambient cursor glow logic
const cursorGlow = document.querySelector('.cursor-glow');

// Function to update cursor glow position
document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
})

});
