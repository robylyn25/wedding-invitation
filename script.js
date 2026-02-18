// Set the wedding date (Year, Month Index 0-11, Day, Hour, Minute)
// Siguraduhin na may specific DAY, bes. Halimbawa: December 18
// Gawin nating bukas para makita mo ang numbers na gumagalaw!
const weddingDate = new Date("February 19, 2026 14:00:00").getTime();
const timer = setInterval(function() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    // Time calculations for days, hours, minutes and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Display the results in the elements with id="days", etc.
    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

    // If the countdown is finished
    if (distance < 0) {
        clearInterval(timer);
        document.getElementById("countdown").innerHTML = "Hooray! Today is the Big Day!";
    }
}, 1000);

function toggleMusic() {
  var music = document.getElementById("weddingMusic");
  var btn = document.getElementById("musicBtn");
  
  if (music.paused) {
    music.play();
    btn.innerHTML = "⏸ Pause";
  } else {
    music.pause();
    btn.innerHTML = "🎵 Play Music";
  }
}