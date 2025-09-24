let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

//to track the turn of the players(x,o)..
let turnO = true;
let count = 0; //to track draw..

//to store winning patterns.. use arrays to store...
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
]

//to add function in reset button we have to create functionn...
const resetGame = () => {
    turno = true;
    count = 0;
    enableBoxes();  //here we call the enableBoxes function...
    msgContainer.classList.add("hide"); //again we have to hide the winner text for new game..
}

//after click to box some action should be perform...
boxes.forEach((box) => {  //for each boxes
    box.addEventListener("click", () => {
        // console.log("box was clicked");
        if(turnO){  //can write also (turnO===true)..(for player= o)..
            box.innerText = "O";
            turnO = false  //to again change the value..
        } else{
            box.innerText = "X"; //player= X...
            turnO = true;
        }
        box.disabled = true;  //it is used because if once click any button the value will remain same we cant. change it...
        count++;

        //to check winner is pattern is matched..
        let isWinner = checkWinner();
        if (count === 9 && !isWinner) {
            gameDraw();
        }
    });
});

//here we create a function because once a winner is find then the boxes should be disabled we can't click any boxes nomore...
const disabledBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

//here we create a function to once again enable the boxes for new game...
const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText =""; //to remove the text for the boxes for new game...
    }
};

//here we make a function to print winner..
const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;  //to print winner in msg class for paragarph tab in html...
    msgContainer.classList.remove("hide");  //to remove hide from paragraph what we did in css file..
    disabledBoxes(); //here we acess the disabledBoxes function..
}

//here function for draw..
const gameDraw = () =>{
    msg.innerText = `Game is Draw.`;
    msgContainer.classList.remove("hide");
    disabledBoxes();
}

//here we make separte function to check winner..
const checkWinner =() => {
    for(let pattern of winPatterns){
        // console.log(pattern[0], pattern[1], pattern[2]);  //to print all pattern..
        // console.log(
        //     boxes[pattern[0]].innerText,
        //     boxes[pattern[1]].innerText,
        //     boxes[pattern[2]].innerText
        // );  //to check boxes value or number of box  and print the value of each box by using innerText..

        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){  //first we check for three postion if value if empty the code will not check the winning pattern if not empty then we have to check winning pattern..
            if(pos1Val === pos2Val && pos2Val === pos3Val) {
                // console.log("winner", pos1Val);
                showWinner(pos1Val);  //to show winner
                return true;

            }
        }
    }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
