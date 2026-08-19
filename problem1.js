function matchWinner(teamAGoals, teamBGoals) {
  
  if (typeof teamAGoals !== "number" || typeof teamBGoals !== "number") {
    return "Invalid";
  }

  // Team A wins
  if (teamAGoals > teamBGoals) {
    return "Team A Won";
  }

  // Team B wins
  else if (teamBGoals > teamAGoals) {
    return "Team B Won";
  }

  // Draw
  else {
    return "Draw";
  }
}


// const a = 5;
// const b = '5';
// console.log(matchResult(a,b));