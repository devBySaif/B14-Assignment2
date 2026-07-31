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
let array="60,75,50";
console.log(isElevatorSafe(array))