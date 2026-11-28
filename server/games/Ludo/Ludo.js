
import { MoveTokenLogic } from "./TokenMovement.js"
import { MakeRoom } from "./RoomMaking.js"
import { CheckUserExist } from "./Helper.js"
import { games } from "./GameState.js"
import {changeTurn} from './ChangeTurn.js'
const waitingPlayers = []
    

console.log(waitingPlayers)


export default function Ludo(io, socket, data) {
  
  socket.on('matching',(data)=>{
    const user = {
      name:data.name,
      id:socket.id,
      playerprofile:data.playerprofile
    }

    const UserExist = CheckUserExist(user,waitingPlayers)
    if(UserExist===false) waitingPlayers.push(user)

    if(waitingPlayers.length>=2)
    {
      const player1 = waitingPlayers.shift()
      const player2 = waitingPlayers.shift()
      MakeRoom(io,player1,player2)
    }
  })

  
  console.log("Ludo session start:", socket.id, data);

  socket.on('join-room',(data)=>{
    

    socket.join(data.roomid)

    socket.emit(
        'initial-game-data',
        games[data.roomid]
    )})

    // roll dice

    socket.on('rolldice',(roomid)=>{
   
    const diceval = Math.ceil(Math.random()*6)
    games[roomid].dice = diceval

    games[roomid].buttondisabled = false

    const game = games[roomid]
    if(diceval===6)
    {
      games[roomid].buttondisabled = true
    }
    
 
    if(diceval !== 6)
    {
      // player1 turn and player1 is locked
        if(game.turn === 1 && game.player1unlock === false)
        {
            changeTurn(roomid)
        }
        else if(game.turn === 2 && game.player2unlock === false)
        {
            changeTurn(roomid)
        }
    }

    io.to(roomid).emit('dicerolldata',games[roomid])
})

    socket.on('moveplayertoken',(data)=>{
      console.log('move token data',data)
      MoveTokenLogic(data)
      changeTurn(data.roomid)
      io.to(data.roomid).emit('playermovedData',games[data.roomid])
    })

    


  socket.on("disconnect", () => {
   
  });
}