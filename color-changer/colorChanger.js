// Generate a random colors
const colorChange = function () {
    const hex = "0123456789ABCDEF"
    let color = '#'
    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)]
    }
    return color
}
console.log(colorChange())

let intervalID;
const startColor = function () {
    intervalID = setInterval(changeColor, 1000)
    function changeColor() {
        document.body.style.backgroundColor = colorChange()
    }
}
document.getElementById('start').addEventListener('click', startColor)

const stopColor = function () {
    clearInterval(intervalID)
    intervalID = null
}
document.getElementById('stop').addEventListener('click', stopColor)
