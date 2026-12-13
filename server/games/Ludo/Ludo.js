
import { MoveTokenLogic } from "./TokenMovement.js"
import { MakeRoom } from "./RoomMaking.js"
import { CheckUserExist } from "./Helper.js"
import { games } from "./GameState.js"
import {changeTurn} from './ChangeTurn.js'
import { SaveLudoDB } from "./SavegameStatsInDatabase.js"
const waitingPlayers = []
const ActivePlayers = []   




export default function Ludo(io, socket, data) {
  
  socket.on('matching',(data)=>{
    const user = {
      name:data.name,
      id:socket.id,
      playerprofile:data.playerprofile
    }
    ActivePlayers.push(user)

    const UserExist = CheckUserExist(user,waitingPlayers)
    if(UserExist===false) waitingPlayers.push(user)
      console.log('waiting players',waitingPlayers)

    if(waitingPlayers.length>=2)
    {
      const player1 = waitingPlayers.shift()
      const player2 = waitingPlayers.shift()
      MakeRoom(io,player1,player2)
    }
  })

  SaveLudoDB()

  
  
  console.log('active players',ActivePlayers)
  socket.on('join-room',(data)=>{
    
    const UpdateUserSocketid = ActivePlayers.find((i)=>i.name===data.name.username)
    UpdateUserSocketid.id = socket.id
    UpdateUserSocketid.roomid = data.roomid
    
    socket.join(data.roomid)

    socket.emit(
        'initial-game-data',
        games[data.roomid]
    )})

    // roll dice

    socket.on('rolldice',(roomid)=>{
      console.log('roll dice socket id',socket.id)
   //old gamestate -- turn 1 --- dice -6 gamephase - rolldice
    const diceval = Math.ceil(Math.random()*6)
    games[roomid].dice = diceval

    // turn 1 --- dice -- 3
 

    const game = games[roomid]
    if(diceval===6)
    {
      games[roomid].phase = "MOVE_TOKEN"
    }
    // now dice value 3 turn--- 1
    

    
 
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
        }else if(game.turn===1 && game.player1unlock===true)
        {
          game.phase = "MOVE_TOKEN"
          // game state --> turn -1 dice -3 phase - movetoken
        }else if(game.turn===2 && game.player2unlock===true){
           game.phase = "MOVE_TOKEN"
        }
    }

    io.to(roomid).emit('dicerolldata',games[roomid])
})

    socket.on('moveplayertoken',(data)=>{
      // player moved there token
      MoveTokenLogic(data)
      changeTurn(data.roomid)
      io.to(data.roomid).emit('playermovedData',games[data.roomid])
    })

    


  socket.on("disconnect", () => {
    const playerLeaved = ActivePlayers.find((i)=> i.id===socket.id)
    const index = waitingPlayers.find((i)=>i.id===socket.id)

    if(index!=-1)
    {
      waitingPlayers.splice(index,1)
    }

    
    io.to(playerLeaved.roomid).emit('playerleaved',playerLeaved)
     console.log('waiting players',waitingPlayers) 
    console.log('socket disconnected',socket.id)
      
  });
}