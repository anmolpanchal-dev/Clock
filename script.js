function updateClock() {
    let d = new Date();
    let hour = d.getHours();
    let minutes = d.getMinutes();
    let seconds = d.getSeconds();

    hour = hour < 10 ? "0" + hour : hour;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    if (hour < 12) {
        document.querySelector('#Greet').innerText = "Good Morning ☀️";
    } else if (hour < 18) {
        document.querySelector('#Greet').innerText = "Good Evening 🌤️";
    } else {
        document.querySelector('#Greet').innerText = "Good Night 🌙";
    }

    document.querySelector('#time').innerText =
        `${hour} : ${minutes} : ${seconds}`;
}

updateClock();
setInterval(updateClock, 1000);