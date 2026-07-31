//Problem-01: Match Winner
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

//Problem-02: Elevator Weight Safety Checker
function isElevatorSafe(weights) {
    let totalweight=0;

   if (!Array.isArray(weights)) {
        return "Invalid";
    }

    for(let weight of weights){
        totalweight=totalweight+weight;
    }

    if(totalweight>400){
        return false
    }
    else{
        return true
    }

}

//Problem-03: AI Token Cost Calculator
function calculateAiCost(tokensUsed) {

 let UnitPrice=5;   
 let cost;
 let finalCost;
 if(typeof tokensUsed != "number" || tokensUsed<0){
    return "Invalid"
 }
 
 if(tokensUsed<=500){
    return 0
 }
 if(tokensUsed>500){
   cost = Math.floor((tokensUsed - 500) / 100);
   finalCost=UnitPrice*cost;
   return finalCost;
 }
}

//Problem-04: Top Rated Restaurant Finder
function topRatedRestaurant(restaurants) {

  let best = restaurants[0];

 if (!Array.isArray(restaurants) || restaurants.length === 0) {
    return "Invalid";
}

for (const restaurant of restaurants) {
    if (restaurant.rating > best.rating) {
        best = restaurant;
    }
}

return best.name.toUpperCase();

}



//Problem-05: Debugging Challenge - API Response Time Monitor
/* এই ফাংশনের সব বাগ খুঁজে ঠিক করো — নাম পরিবর্তন করবে না */
function averageResponseTime(times) {
  if (!Array.isArray(times)) {
        return "Invalid";
   }


   if (times.length === 0) {
        return "Invalid";
    }

    for(const time of times){
        if(typeof time !== "number"){
            return  "Invalid"
        }
    }

 let total = 0;
    for (let i = 0; i < times.length; i++) {
        total = total + times[i];
    }

  return total / times.length;
}

