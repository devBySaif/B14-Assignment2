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

console.log(calculateAiCost(1000))