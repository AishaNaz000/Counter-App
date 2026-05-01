let count = 0;

let counter = document.getElementById('counter');
let plus = document.getElementById('plus');
let reset = document.getElementById('reset');
let minus = document.getElementById('minus');

plus.addEventListener('click', () => {
    count++;
    counter.innerText = count;
});

minus.addEventListener('click', () => {
    count--;
    counter.innerText = count;
});

reset.addEventListener('click', () => {
    count = 0;
    counter.innerText = count;
});