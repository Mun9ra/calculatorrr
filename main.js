let calculator =document.querySelector(".calculator")
let tugmalar =document.querySelectorAll(".btn")
let tozalash =document.querySelector(".qizil")
let hisoblash =document.querySelector(".yashil")
let input =document.querySelector("input")

tugmalar.forEach(tugma =>{
    tugma.addEventListener("click", function(){
        input.value = input.value + tugma.textContent
    })
})
hisoblash.addEventListener("click", function (){
    input.value = eval(input.value)
})
tozalash.addEventListener("click", function(){
    input.value = ""
})
 
document.addEventListener("keydown", function () {
    console.log(event.key)
    if(event.key == "Enter") {
        input.value = eval(input.value)
    }
})