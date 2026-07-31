function matchWinner(teamAGoals, teamBGoals) {
  if(typeof teamAGoals != "number" || typeof teamBGoals !="number"){
    return "Invalid"
  }

  else if(teamAGoals>teamBGoals){
    return "Team A Won"
  }

  else if(teamBGoals>teamAGoals){
    return "Team B Won"
  }
  else {
    return "Draw"
  }
}

// console.log(matchWinner(2,2));
