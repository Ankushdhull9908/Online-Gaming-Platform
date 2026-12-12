import { GameState } from "./GameState.js"
import { games } from "./GameState.js"

export function MakeRoom(io,player1,player2)
{
  const oldplayer1data = player1
  const oldplayer2data = player2
  const player1turn = {...player1,turn:1}
  const player2turn = {...player2,turn:2}
  player1 = player1turn
  player2 = player2turn
  
  const roomid = Math.ceil(Math.random()*9999)

  const player1socket = io.sockets.sockets.get(player1.id)
  const player2socket = io.sockets.sockets.get(player2.id)

  if(!player1socket || !player2socket)
  {
    console.log('error in player socket')
     return
  }

  player1socket.join(roomid)
  player2socket.join(roomid)
  
  io.to(roomid).emit('matchfound',{players:[player1,player2],roomid:roomid})
  games[roomid] = GameState(oldplayer1data,oldplayer2data,roomid)
  
}