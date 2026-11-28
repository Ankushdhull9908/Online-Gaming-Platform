export function CheckUserExist(user,waitingPlayers)
{
  const Exist = waitingPlayers.find((i)=>i.name===user.name)
  if(Exist)
  {
    return true
  }else{
    return false
  }
}