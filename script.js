const button = document.getElementById('main-button');
const reset = document.getElementById('reset-button');
const counter = document.getElementById('counter');

let clicks = 0;

function counterOutput() {
    counter.textContent = `Times Clicked: ${clicks}`;
}

button.addEventListener('click', () => {
    clicks++;
    counterOutput();
    counter.style.color = "black";
})

reset.addEventListener('click', () => {
    clicks = 0;
    counterOutput();
    counter.style.color = "red";
})