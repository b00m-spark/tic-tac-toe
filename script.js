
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
    displayBoard(){
        for (let row of gameBoard)
            console.log(row);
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

function createGame(){
    const player1 = createPlayer("player1");
    const player2 = createPlayer("player2");
    const gameBoard = createGameBoard();

    let lastTurn = 2;
    let winner = "";
    
    return {playGame() {
        while (true)
        {
            let move = {};
            if (lastTurn === 2){
                move = player1.getMove();
                gameBoard.placePieceIn(move.row, move.col, "X");
                lastTurn = 1;
            }
            else{
                move = player2.getMove();
                gameBoard.placePieceIn(move.row, move.col, "O");
                lastTurn = 2;
            }
            gameBoard.displayBoard();

            winner = gameBoard.checkWon();
            if (winner === "X"){
                console.log("player1 won!");
                break;
            }
            else if (winner === "O"){
                console.log("player2 won!");
                break;
            }

            if (gameBoard.checkFull()){
                console.log("TIE");
                break;
            }
        }
    }}
}

let game = createGame();
game.playGame();