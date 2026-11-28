

 export function GameState(oldplayer1data,oldplayer2data)
  {
   return {
       players:[oldplayer1data,oldplayer2data],
       dice:null,
       turn:1,
       player1token:{
        token:[{position:32,movedSteps:0,status:'locked'},{position:33,movedSteps:0,status:'locked'},{position:47,movedSteps:0,status:'locked'},{position:48,movedSteps:0,status:'locked'}]
       },
       player2token:{
        token:[{position:191,movedSteps:0,status:'locked'},{position:192,movedSteps:0,status:'locked'},{position:176,movedSteps:0,status:'locked'},{position:177,movedSteps:0,status:'locked'}]
       },
       player1unlock:false,
       player2unlock:false,
       buttondisabled:false
  }

  }

  export const games = {}
