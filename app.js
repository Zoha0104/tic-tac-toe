let boxes =document.querySelectorAll(".box");
let reset= document.querySelector("#reset");
let msgContainer =document.querySelector(".msg-container")
let msg= document.querySelector("#msg");
let newgame= document.querySelector("#newgame");
let tie= document.querySelector(".tie");
let tienewgame=document.querySelector("#tienewgame");


const winPatterns = 
[[0 ,1 ,2],
[0,3,6] ,
[0,4,8],
[1,4,7],
[2,5,8],
[2,4,6],
[3,4,5],
[6,7,8],
];
let turnO =true;
const resetgame=() =>{
     turnO = true;
     enableBoxes();
     msgContainer.classList.add("hide");
      tie.classList.add("hide");
    
}


boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
       
        if (turnO){
            box.innerText="O"
            turnO=false;

        }else{
            box.innerText="X";
             turnO=true;
        }
        box.disabled=true;
        checkWinner();
        checkTie();
    })
})

const disableBoxes = () =>{
    for(let box of boxes){
         box.disabled=true;
    }
}

const enableBoxes = () =>{
    for(let box of boxes){
         box.disabled=false;
         box.innerText="";
    }
}

const showWinner =(winner) =>{
    msg.innerText = `Congratulations, winner is ${winner}`;
    msgContainer.classList.remove("hide");
}



const checkWinner =() =>{
    for(let pattern of winPatterns) {
           let pos1= boxes[pattern[0]].innerText;
             let pos2=boxes[pattern[1]].innerText;
            let pos3= boxes[pattern[2]].innerText;
 if (pos1 !="" &&  pos2 !="" && pos3 !="" ){    
    if (pos1 == pos2 && pos2== pos3  ){
        console.log("winner",pos1)
        showWinner(pos1);
        return true; 
    }


     }   
    }
    return false;
}

const showTie = () => {
    tie.classList.remove("hide");
};


const checkTie = () => {
    let isTie = true;

    for (let box of boxes) {
        if (box.innerText == "") {
            isTie = false;
        }
    }

    if (isTie == true && checkWinner() == false) {
        showTie();
    }
};





newgame.addEventListener("click",resetgame);

reset.addEventListener("click",resetgame);

tienewgame.addEventListener("click" , resetgame);














