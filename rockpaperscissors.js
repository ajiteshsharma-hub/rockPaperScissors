let userScore= 0;
let compScore= 0;
let userScorePara= document.querySelector("#userScore");
let compScorePara= document.querySelector("#compScore");
let msgContainer= document.querySelector("#msg")

const choices= document.querySelectorAll(".choice")

choices.forEach((choice)=>{
    console.log(choice)
    choice.addEventListener("click",()=>{
        let userChoice= choice.getAttribute("id")
        playGame(userChoice)
    })
})

let genCompChoice= ()=>{
    let options= ["rock", "paper", "scissors"]
    let randomIdx= Math.floor(Math.random() * 3)

    return options[randomIdx];
}

const drawGame= () =>{
    msgContainer.innerText= "Game was draw. Play again"
    msgContainer.style.backgroundColor= "black"
}

let compChoice= genCompChoice()

const showWinner=(userWin) => {
    if(userWin){
        userScore++;
        userScorePara.innerText= userScore
        msgContainer.innerText= "You won!"
        msgContainer.style.backgroundColor= "green"
    }

    else{
        compScore++;
        compScorePara.innerText= compScore
        msgContainer.innerText= "You lost!"
        msgContainer.style.backgroundColor= "red"
    }
}

const playGame= (userChoice)=>{
        let compChoice= genCompChoice()
        console.log(`User choice= ${userChoice}`)


        console.log(`Computer choice= ${compChoice}`)

        if( userChoice===compChoice){
            drawGame()
        }
        else {
            let userWin= true;

            if(userChoice==="rock"){
                userWin= compChoice==="paper" ? false : true
            }

            else if(userChoice==="paper"){
                userWin= compChoice=== "scissors" ? false : true
            }
            else{
                userWin= compChoice==="rock" ? false : true
            }
            showWinner(userWin)
        }
}