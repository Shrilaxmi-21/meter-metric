const inputEl = document.getElementById("convert")
const buttonEl = document.getElementById("convert-id")

const length = document.getElementById("len")
const volume = document.getElementById("vol")
const mass = document.getElementById("mass")

const meter = 3.281 
const liter = 0.264 
const kilogram = 2.204 

//buttonEl.addEventListener("click", calculate)
function calculate(){
    let basevalue = Number(inputEl.value)
    let feet = (basevalue * meter).toFixed(3)
    let meters = (basevalue / meter).toFixed(3)
    length.textContent = `${basevalue}meters = ${feet}feet |${meters}meters`
    
    let gallons = (basevalue * liter).toFixed(3)
    let liters = (basevalue / liter).toFixed(3)
    volume.textContent = `${basevalue}liters = ${gallons}gallons |${liters}liters`

    let pounds = (basevalue * kilogram).toFixed(3)
    let kilos = (basevalue / kilogram).toFixed(3)
    mass.textContent = `${basevalue}kilos = ${pounds}pounds |${kilos}kilos`
    
}
buttonEl.addEventListener("click",calculate)