import { games } from "./GameState.js"
export function changeTurn(roomid)
    {
      // turn - 1 dice - 3 
        if(games[roomid].dice===6){
          games[roomid].phase = "ROLL_DICE"
          return
        }

        if(games[roomid].phase==="playerclashed")
        {
          games[roomid].phase = "ROLL_DICE"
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
        games[roomid].phase = "ROLL_DICE"
        }else {
         games[roomid].turn = 1
         games[roomid].phase = "ROLL_DICE"
        }
        }
   
    }