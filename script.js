
function createGameBoard() {
    let gameBoard = [
    [".", ".", "."],
    [".", ".", "."],
    [".", ".", "."]
  ];

    return {
    placePieceIn(row, col, piece){
        gameBoard[row][col] = piece;
    },
    checkWon()
    {
        const lines = [
            // rows
            [[0,0], [0,1], [0,2]],
            [[1,0], [1,1], [1,2]],
            [[2,0], [2,1], [2,2]],
            // cols
            [[0,0], [1,0], [2,0]],
            [[0,1], [1,1], [2,1]],
            [[0,2], [1,2], [2,2]],
            // diagonals
            [[0,0], [1,1], [2,2]],
            [[0,2], [1,1], [2,0]]
        ];
        for (let line of lines){
            const [a, b, c] = line;
            const v1 = gameBoard[a[0]][a[1]];
            const v2 = gameBoard[b[0]][b[1]];
            const v3 = gameBoard[c[0]][c[1]];

            if (v1 != "." && v1 === v2 && v2 == v3)
                return v1;
        }
        return "";
    },
    checkFull()
    {
        if (gameBoard.some(row => row.includes(".")))
            return false;
        return true;
    },
    checkOccupied(row, col)
    {
        if (gameBoard[row][col] === ".")
            return false;
        return true;
    },
    displayBoard(){
        for (let row of gameBoard)
            console.log(row);
    },
    clear() {
        gameBoard = [
    [".", ".", "."],
    [".", ".", "."],
    [".", ".", "."]];
    }
    }
}

function createPlayer(playerName){
    let name = playerName;
    return  {
    getMove()
    {
        const row = prompt(`${name} please enter row (0, 1, or 2):`);
        const col = prompt(`${name} please enter column (0, 1, or 2):`);
        return {row, col};
    }
    }
}


    const player1 = createPlayer("player1");
    const player2 = createPlayer("player2");
    const gameBoard = createGameBoard();

    let winner = "";

let currentPlayer = "X";

const gridboxes = document.querySelectorAll(".grid-box");
const display = document.querySelector(".header");

function restart(){
    gridboxes.forEach(gridbox => {
        gridbox.innerHTML = "";
    })
}

gridboxes.forEach(function(gridbox){
    gridbox.addEventListener("click", ()=> {
        let row = gridbox.getAttribute("data-row");
        let col = gridbox.getAttribute("data-col");

        //check if this box is occupied already, if so, return and don't do anything
        if (gameBoard.checkOccupied(row, col))
            return;
        //if someone already won, return and do nothing
        if (winner != "")
            return;

        //update the newly placed piece in the backend
        gameBoard.placePieceIn(row, col, currentPlayer);
            //gameBoard.displayBoard();

        //update on the webpage
        const img = document.createElement("img");
        if (currentPlayer === "X")
            img.src = "cross.svg";
        else
            img.src = "circle-outline.svg";
        img.classList.add("piece");
        gridbox.appendChild(img);

        //check if anyone has won or if the board is full
        winner = gameBoard.checkWon();
        if (winner === "X")
            display.textContent = "Player 1 won!";
        else if (winner === "O")
            display.textContent = "Player 2 won!";
        else if (gameBoard.checkFull())
            display.textContent = "A Tie";
        else{
        //switch the player for next turn
        currentPlayer = (currentPlayer === "X")? "O": "X";
        display.textContent = "Current player: " + currentPlayer;
        }               
    })
})

const restartBtn = document.querySelector(".restart-btn")
restartBtn.addEventListener("click", () => {
    gameBoard.clear();
    restart();
    winner = "";
    display.textContent = "Current player: " + currentPlayer;
})