import { SOCKET_URL } from '/API.js';

const socket = io(SOCKET_URL, {
    transports: ["websocket"],
    reconnection: true,
    reconnectionAttempts: 10,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    withCredentials: true
});

socket.on("connect", () => {
    console.log("CONNECTED:", socket.id);

    console.log(
        "TRANSPORT:",
        socket.io.engine.transport.name
    );
});

socket.on("connect_error", (error) => {
    console.log("CONNECTION ERROR:", error.message);
});

socket.on("disconnect", (reason) => {
    console.log("DISCONNECTED:", reason);
});

socket.io.on("reconnect_attempt", (attempt) => {
    console.log("RECONNECT ATTEMPT:", attempt);
});

socket.io.on("reconnect", (attempt) => {
    console.log("RECONNECTED AFTER:", attempt);
});

socket.io.on("reconnect_failed", () => {
    console.log("RECONNECTION FAILED");
});
const params = new URLSearchParams(window.location.search)
const roomid = params.get('roomid')
const username = JSON.parse(localStorage.getItem('player'))
const myturn = localStorage.getItem('turn')

const diceElement = document.getElementById('dice')
const diceFace = document.querySelector('.dice-face')
var turnTimerInterval = null
var currentUITurn = null
var turnTime = 15
var YouCanMoveToken = false

var gamephase = null
LoadLudoBoard()
console.log(myturn)
if(username)
{
    socket.emit('join-games-server',{name:username.username,game:'Ludo'})

    if(roomid) socket.emit('join-room',{name:username,roomid:roomid})
}




socket.on('initial-game-data',(data)=>{

    console.log('initial game data',data)

    if(data)
    {
        gamephase = data.phase
        console.log('game phase',gamephase)
        SpawnPlayersTokenOnBoard(data)
        const myPlayer = data.players[Number(myturn) - 1]
        const opponent = data.players[2 - Number(myturn)]


        if(myPlayer)
        {
            document.getElementById('myName').innerHTML =myPlayer.name

            if(myPlayer.playerprofile)
            {
                document.getElementById('myProfile').src =
                    myPlayer.playerprofile
            }
        }

        if(opponent)
        {
            document.getElementById('opponentName').innerHTML =opponent.name

            if(opponent.playerprofile)
            {
                document.getElementById('opponentProfile').src = opponent.playerprofile
            }
        }

        if(data.turn == myturn && gamephase=="ROLL_DICE")
        {
            document.getElementById('diceroll').disabled = false
            document.getElementById('playerturnText').innerHTML ='Your Turn'
        }
        else
        {
            document.getElementById('diceroll').disabled = true
            document.getElementById('playerturnText').innerHTML ="Opponent's Turn"
        }
        UpdateTurnUI(data.turn)
    }

})

function LoadLudoBoard()
{
     const ludoBoard = document.getElementById('ludo-board')
     for(var i = 0;i<255;i++)
     {
        const cell = document.createElement('div')
        cell.classList.add('cell')
        //cell.innerText =i
        ludoBoard.append(cell)
     }

}

document.getElementById('diceroll').addEventListener('click',()=>{
    socket.emit('rolldice',roomid)
    document.getElementById('diceroll').disabled=true
})

function SpawnPlayersTokenOnBoard(data)
{
    const cells = document.getElementsByClassName('cell')
    
    for(var i=0;i<4;i++)
    {
        const token = document.createElement('div')
        token.dataset.token = i
        token.dataset.turn = 1
        token.id = `player1token${i}`

        const position = data.player1token?.token[i].position
        cells[position].append(token)

        token.addEventListener('click',(i)=>{
              if(gamephase==="ROLL_DICE")
              {
                alert('clicked twice')
                return
              }
              if(gamephase==="MOVE_TOKEN" && i.target.dataset.turn===myturn)
               {
                
                socket.emit('moveplayertoken',{roomid:roomid,token:i.target.dataset.token})
               }    
        })
        
    }
     for(var i=0;i<4;i++)
    {
        const token = document.createElement('div')
        token.id = `player2token${i}`
        token.dataset.token = i
        token.dataset.turn = 2
        const position = data.player2token?.token[i].position
        cells[position].append(token)
 
        token.addEventListener('click',(i)=>{
             if(gamephase==="ROLL_DICE")
              {
                alert('clicked twice')
                return
              }
               if(gamephase=="MOVE_TOKEN" && i.target.dataset.turn===myturn)
               {
                   
                    socket.emit('moveplayertoken',{roomid:roomid,token:i.target.dataset.token})
               }   
        })
    }
}

socket.on('dicerolldata',(dicedata)=>{
    console.log('dice roll data',dicedata)
    gamephase = dicedata.phase


diceElement.classList.remove('rolling')

/* Force browser to restart animation */
void diceElement.offsetWidth

diceElement.classList.add('rolling')


/* Show random numbers while rolling */

let rollCount = 0

const diceAnimation = setInterval(()=>{

    const randomNumber =
        Math.floor(Math.random() * 6) + 1

    diceFace.innerHTML = randomNumber

    rollCount++

    if(rollCount >= 5)
    {
        clearInterval(diceAnimation)

        diceFace.innerHTML = dicedata.dice
    }

},100)
    console.log('whose turn',dicedata.turn)
    console.log('my turn',myturn)

    document.getElementById('diceval').innerHTML = `dice val ${dicedata.dice}`
            if(dicedata.phase==="MOVE_TOKEN")
            {
                
            document.getElementById('diceroll').disabled = true
            return
            }
    
            if(dicedata.phase==="ROLL_DICE" &&dicedata.turn==myturn)
        {
           
            document.getElementById('diceroll').disabled = false
            document.getElementById('playerturnText').innerHTML = 'Your turn'
        }else{
            document.getElementById('diceroll').disabled = true
            document.getElementById('playerturnText').innerHTML = 'Opponent turn'
        }
        UpdateTurnUI(dicedata.turn)
    



    //if players token is unlocked than first wait for player to move than update turn
        
    
    //const cells = document.getElementsByClassName('cell')
    
     
})

function UpdateTokenPosition(data)
{
    const cells = document.getElementsByClassName('cell')

    // Player 1
    for(var i=0;i<4;i++)
    {
        const token = document.getElementById(`player1token${i}`)

        const position = data.player1token.token[i].position

        cells[position].append(token)
    }

    // Player 2
    for(var i=0;i<4;i++)
    {
        const token = document.getElementById(`player2token${i}`)

        const position = data.player2token.token[i].position

        cells[position].append(token)
    }
}



socket.on('playermovedData',(data)=>{
    console.log('player move data',data)
    gamephase = data.phase

    UpdateTokenPosition(data)
    if(data.turn==myturn && data.phase==="ROLL_DICE")
        {
            
            document.getElementById('diceroll').disabled = false
            document.getElementById('playerturnText').innerHTML = 'Your turn'
        }else{
            document.getElementById('diceroll').disabled = true
            document.getElementById('playerturnText').innerHTML = 'Opponent turn'
        }
        UpdateTurnUI(data.turn)
})


console.log(roomid)
console.log('move token',YouCanMoveToken)


function UpdateTurnUI(turn)
{
    const myPlayerCard =
        document.getElementById('myPlayerCard')

    const opponentPlayerCard =
        document.getElementById('opponentPlayerCard')

    const myTimer =
        document.getElementById('myTimer')

    const opponentTimer =
        document.getElementById('opponentTimer')

    myPlayerCard.classList.remove('active-player')
    opponentPlayerCard.classList.remove('active-player')

    document
        .querySelectorAll('.turn-token')
        .forEach(token => {
            token.classList.remove('turn-token')
        })

    if(Number(turn) === Number(myturn))
    {
        myPlayerCard.classList.add('active-player')

        myTimer.innerHTML = turnTime

        document
            .querySelectorAll(`[data-turn="${myturn}"]`)
            .forEach(token => {
                token.classList.add('turn-token')
            })

    }
    else
    {
        opponentPlayerCard.classList.add('active-player')

        opponentTimer.innerHTML = turnTime
        document
            .querySelectorAll(
                `[data-turn="${turn}"]`
            )
            .forEach(token => {
                token.classList.add('turn-token')
            })
    }


    if(currentUITurn !== Number(turn))
    {
        currentUITurn = Number(turn)

        StartTurnTimer(turn)
    }
}


function StartTurnTimer(turn)
{
    clearInterval(turnTimerInterval)

    let timeLeft = 15

    const timer =
        Number(turn) === Number(myturn)
            ? document.getElementById('myTimer')
            : document.getElementById('opponentTimer')


    timer.innerHTML = timeLeft


    turnTimerInterval = setInterval(() => {

        timeLeft--

        timer.innerHTML = timeLeft


        if(timeLeft <= 0)
        {
            clearInterval(turnTimerInterval)

            timer.innerHTML = '0'
        }

    },1000)
}
function ShowVictoryAnimation()
{
    const overlay = document.getElementById('victoryOverlay')
    const confettiContainer = document.getElementById('victoryConfetti')

    overlay.classList.add('show')

    confettiContainer.innerHTML = ''

    const colors = [
        '#ffd700',
        '#ff4757',
        '#2ecc71',
        '#3498db',
        '#ffffff',
        '#ff8c00'
    ]

    for(let i = 0; i < 100; i++)
    {
        const confetti = document.createElement('div')

        confetti.classList.add('confetti-piece')

        confetti.style.left = Math.random() * 100 + '%'

        confetti.style.background =
            colors[Math.floor(Math.random() * colors.length)]

        confetti.style.animationDuration =
            (2 + Math.random() * 3) + 's'

        confetti.style.animationDelay =
            Math.random() * 2 + 's'

        confettiContainer.append(confetti)
    }
}


// Continue button

document.getElementById('victoryCloseBtn').addEventListener('click', () => {

    window.location.href =
        '/client/public/games/LudoGame/LudoModeSelection/LudoModeSelection.html'

})

socket.on('playerleaved',(data)=>{
     document.getElementById('playerturnText').innerHTML =
        'YOU WON! 🏆'

    // Show victory animation
    ShowVictoryAnimation()
   
})