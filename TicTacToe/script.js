let currentPlayer = "X";
let gameActive = true;

function play(cell){

    if(cell.innerText !== "" || !gameActive){
        return;
    }

    cell.innerText = currentPlayer;

    if(checkWinner()){
        document.getElementById("status").innerText = currentPlayer + " Wins!";
        gameActive = false;
        return;
    }

    if(checkDraw()){
        document.getElementById("status").innerText = "Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    document.getElementById("status").innerText = "Player " + currentPlayer + " Turn";
}

function checkWinner(){

    let cells = document.querySelectorAll(".cell");

    let patterns = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];

    for(let pattern of patterns){
        let a = cells[pattern[0]].innerText;
        let b = cells[pattern[1]].innerText;
        let c = cells[pattern[2]].innerText;

        if(a !== "" && a === b && b === c){
            return true;
        }
    }

    return false;
}

function checkDraw(){
    let cells = document.querySelectorAll(".cell");

    for(let cell of cells){
        if(cell.innerText === ""){
            return false;
        }
    }

    return true;
}

function resetGame(){

    let cells = document.querySelectorAll(".cell");

    cells.forEach(cell => {
        cell.innerText = "";
    });

    currentPlayer = "X";
    gameActive = true;

    document.getElementById("status").innerText = "Player X Turn";
}