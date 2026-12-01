import { games } from "./GameState.js"
export function changeTurn(roomid)
    {
     
        if(games[roomid].dice===6){
          games[roomid].diceEnable=true
          return
        }

        if(games[roomid].turn==='invalidplayer2move')
        {
          games[roomid].turn=2
          return
          
        }else if(games[roomid].turn==='invalidplayer1move'){
          games[roomid].turn=1
          return
        }else{
          if(games[roomid].turn==1)
        {
        games[roomid].turn = 2
        }else{
         games[roomid].turn = 1
        }
        }
   
    }