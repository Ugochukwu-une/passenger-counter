let count = 0
let countElement = document.getElementById("count-el")
let saveElement = document.getElementById("save-el")

function increment() {
    count += 1
    countElement.textContent = count
}

function save() {
    let previousCount = count + " - "
    saveElement.textContent += previousCount
    countElement.textContent = 0
    count = 0
}

// let name = "Ugochukwu"
// let greets = "Hi Dear"

// function greeting() {
//     let myGreeting = greets + ", " + name +"!"
//     console.log(myGreeting)
// }

// greeting()

// let myPoints = 3

// function add3Points() {
//     myPoints +=3
// }

// function remove1Point() {
//     myPoints -=1
// }

// add3Points()
// add3Points()
// add3Points()
// remove1Point()
// remove1Point()

// console.log(myPoints)