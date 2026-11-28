import { games } from "./GameState.js"
import { player1path } from "./PlayerPaths.js"
import { player2path } from "./PlayerPaths.js"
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
        }else{
           game.turn = 'invalidplayer2move'
        }
      }
    }
