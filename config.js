generateRandom()
let cards = []
let sum = 0
const displayCards = document.getElementById("cardShow")
const sumShow = document.getElementById("sumShow")

let firstCard = generateRandom()
let secondCard = generateRandom()
cards =[firstCard,secondCard]
const cardFromLocal = JSON.parse(localStorage.getItem("cards"))
if(cardFromLocal){
  newGame()
}

function newGame(){
  localStorage.setItem("cards",JSON.stringify(cards))
  let overallCards = ""
  cards.forEach(card=>{
    overallCards  += card + " "
    sum += card
  })
  displayCards.textContent  =`Cards ${overallCards}` 
  sumShow.textContent = "Sum : " + sum
}
function generateRandom(){
  let randomNumber = Math.floor(Math.random()*13)+1
  return randomNumber
}
if(sum>23){
  alert("No other cards.")
}else{
  function newCard(){
    sum = 0
    cards.push(generateRandom())
    newGame()
}
}