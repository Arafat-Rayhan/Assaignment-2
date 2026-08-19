function isElevatorSafe(weights) {

  // Check if the input is an array
  if (!Array.isArray(weights)) {
    return "Invalid";
  }
 let totalWeight = 0;
 for(const weight of weights){
  totalWeight +=  weight;
 }


  if (totalWeight <= 400) {
    return true;
  } else {
    return false;
  }
}

const arrayOfWeight=[32,12,23,43,];
console.log(isElevatorSafe(arrayOfWeight));