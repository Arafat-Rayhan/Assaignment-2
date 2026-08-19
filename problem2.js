function isElevatorSafe(weights) {

  // Check if the input is an array
  if (!Array.isArray(weights)) {
    return "Invalid";
  }

  // Variable to store total weight
  let totalWeight = 0;

  // Add every person's weight
  for (let i = 0; i < weights.length; i++) {
    totalWeight = totalWeight + weights[i];
  }

  // Check if total weight is safe
  if (totalWeight <= 800) {
    return true;
  } else {
    return false;
  }
}