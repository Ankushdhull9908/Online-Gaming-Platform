import { games } from "./GameState.js"
import { player1path } from "./PlayerPaths.js"
import { player2path } from "./PlayerPaths.js"
import { TokenSpawnPos } from "./GameState.js"
import {safetoken} from './PlayerPaths.js'

function checksafe(playerTokenPos)
{
   const isSafe = safetoken.find((i)=> i===playerTokenPos)
   if(isSafe) return true 
   else return false
}

function checkopponentToken(player1tokenpos,playerid,roomid)
{
    console.log(player1tokenpos,playerid)

    if(playerid==="player1")
    {
       const find = games[roomid].player2token.token.find((i)=> i.position===player1tokenpos)
       console.log('yes it exist 1',find)
       if(find)
       {
        games[roomid].player2token.token[find.id].position = TokenSpawnPos.player2[find.id]
        games[roomid].player2token.token[find.id].status = 'locked'
        games[roomid].player2token.token[find.id].movedSteps =0
        games[roomid].phase = "playerclashed"
       }
    }
    if(playerid==="player2")
    {
       const find = games[roomid].player1token.token.find((i)=> i.position===player1tokenpos)
       console.log('yes it exist 2',find)
       if(find)
       {
        games[roomid].player1token.token[find.id].position = TokenSpawnPos.player1[find.id]
        games[roomid].player1token.token[find.id].status = 'locked'
        games[roomid].player1token.token[find.id].movedSteps =0
        games[roomid].phase = "playerclashed"
       }
       
    }

    
}
export function MoveTokenLogic(data)
    {

      const game = games[data.roomid]

      if(game.turn==1)
      {
        
        if(game.player1token.token[Number(data.token)].status=="locked" && game.dice==6)
        { 
          game.player1token.token[Number(data.token)].position = player1path[0]
          game.player1token.token[Number(data.token)].status="unlocked"
          game.player1unlock=true
        }else if(game.player1token.token[Number(data.token)].status=="unlocked"){
          const movedsteps = game.player1token.token[Number(data.token)].movedSteps
          game.player1token.token[Number(data.token)].position = player1path[movedsteps+game.dice]
          game.player1token.token[Number(data.token)].movedSteps = movedsteps+game.dice
          const isSafe = checksafe(game.player1token.token[Number(data.token)].position)
          if(isSafe===false) checkopponentToken(game.player1token.token[Number(data.token)].position,'player1',data.roomid)
          
        }else{
          game.turn = 'invalidplayer1move'
        }
      }else if(game.turn==2){
        if(game.player2token.token[Number(data.token)].status=='locked' && game.dice==6)
        {
            game.player2token.token[Number(data.token)].position = player2path[0]
            game.player2token.token[Number(data.token)].status="unlocked"
            game.player2unlock=true
        }else if(game.player2token.token[Number(data.token)].status=='unlocked'){
            const movedsteps = game.player2token.token[Number(data.token)].movedSteps
            game.player2token.token[Number(data.token)].position = player2path[movedsteps+game.dice]
            game.player2token.token[Number(data.token)].movedSteps = movedsteps+game.dice
            const isSafe = checksafe(game.player1token.token[Number(data.token)].position)
            if(isSafe===false) checkopponentToken(game.player2token.token[Number(data.token)].position,'player2',data.roomid)
        }else{
           game.turn = 'invalidplayer2move'
        }
      }
      
    }
