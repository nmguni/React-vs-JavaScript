const gameBoard = document.querySelector('#gameboard')
const infoDisplay = document.querySelector('#info')


const startCells = [
   " ", " ", " ",
   " ", " ", " ",
   " ", " ", " ",
]

let go = "circle"

infoDisplay.textContent = "circleCircle Goes First"

function createBoard() {

   startCells.forEach((_cell, index) => {
      const cellElement = document.createElement("div")
      cellElement.classList.add("squar")
      cellElement.id = index

      cellElement.addEventListener("click", addGo)
      gameBoard.append(cellElement)
   })

}

createBoard()

function addGo(e) {
   // console.log('clicked', e.target);

   const goDisplay = document.createElement("div");
   goDisplay.classList.add(go)
   e.target.append(goDisplay)

   go = go === "circle" ? "cross" : "circle"

   infoDisplay.textContent = "it is now " + go + "'s go"

   e.target.removeEventListener("click", addGo)

   checkScore()


}

function checkScore() {

   const allSquars = document.querySelectorAll(".squar")

   const winningCombos = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
   ]


   //  circle wins 
   winningCombos.forEach(array => {
      const circleWins = array.every(cell => allSquars[cell].firstChild?.classList.contains("circle"))

      if (circleWins) {
         infoDisplay.textContent = "circle wins"

         allSquars.forEach(squar => squar.replaceWith(squar.cloneNode(true)))

      }
   })


   //  cross wins 
   winningCombos.forEach(array => {
      const crossWins = array.every(cell => allSquars[cell].firstChild?.classList.contains("cross"))

      if (crossWins) {
         infoDisplay.textContent = "cross wins"
         allSquars.forEach(squar => squar.replaceWith(squar.cloneNode(true)))
      }
   })





}