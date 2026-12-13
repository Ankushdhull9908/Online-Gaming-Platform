export const TokenSpawnPos = {
    player1:{0:32,1:33,2:47,3:48},
    player2:{0:191,1:192,2:176,3:177}
}

 export function GameState(oldplayer1data,oldplayer2data)
  {
   return {
       players:[oldplayer1data,oldplayer2data],
       dice:null,
       turn:1,
       player1token:{
        token:[{position:TokenSpawnPos.player1[0],movedSteps:0,status:'locked',id:0},{position:TokenSpawnPos.player1[1],movedSteps:0,status:'locked',id:1},{position:TokenSpawnPos.player1[2],movedSteps:0,status:'locked',id:2},{position:TokenSpawnPos.player1[3],movedSteps:0,status:'locked',id:3}]
       },
       player2token:{
        token:[{position:TokenSpawnPos.player2[0],movedSteps:0,status:'locked',id:0},{position:TokenSpawnPos.player2[1],movedSteps:0,status:'locked',id:1},{position:TokenSpawnPos.player2[2],movedSteps:0,status:'locked',id:2},{position:TokenSpawnPos.player2[3],movedSteps:0,status:'locked',id:3}]
       },
       player1unlock:false,
       player2unlock:false,
       phase:"ROLL_DICE"
  }

  }

  export const games = {}
