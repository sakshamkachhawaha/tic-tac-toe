const btn=document.querySelectorAll(".cell");
let currentPlayer="X";
const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];
for(let i=0; i<9; i++){
    btn[i].addEventListener("click",()=>{

        if (btn[i].textContent!="") return
        btn[i].textContent=currentPlayer;

        if (isWiner()){
            setTimeout(()=>{
            alert (`${currentPlayer} wins`)
            reset()
            },100)

            return
        }
        if (isDraw()){
            setTimeout(()=>{
            alert(`Its a Draw`)
            reset()
            },100)
            
            return
        }
        currentPlayer = currentPlayer==="X"?"O":"X";



    })
}

function isWiner(){
    for (let pattern of winPatterns){
        const [a,b,c] = pattern;

        if (
            btn[a].textContent &&
            btn[a].textContent==btn[b].textContent &&
            btn[a].textContent==btn[c].textContent
        ){
            return true;
        }
    }
    return false;
}

function isDraw(){
    for (let i=0; i<btn.length; i++){
        if (btn[i].textContent=="")
            return false
    }
    return true
}

function reset(){
    for(let i=0; i<btn.length; i++){
        btn[i].textContent="";
        currentPlayer="X"
    }
}


/* 1. Select all cells:
       Select all cells
       Add click event listener
       Console log the clicked cell index (cell.dataset.index)

    2. Handle click
        Create a variable for current player, initially "X"
        On click, show X or O inside the cell
        Switch player after each click, currentPlayer==="X"?"0":"X";

    3. Check winner
        use this winning combinations array 
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];
        Check after every move (all the three index (of winPattern element) have same value)
        Log winner in console
    
    4. Draw the game
        How do we know board is full?
        Hint: loop through cells

    5. Restart game
        What needs reset?
        Cells
        Player turn

*/

