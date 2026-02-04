const incrementButton = document.querySelector('#increment-btn')
const resetButton = document.querySelector('#reset-btn')
const counter = document.querySelector('#counter')

let count = 0

incrementButton.addEventListener('click', () => {
    count++
    counter.textContent = `${count}`;
})

resetButton.addEventListener('click', () => {
    count = 0
    counter.textContent = `${count}`
})

