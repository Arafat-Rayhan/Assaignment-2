function averageResponseTime(times) {
  if (!Array.isArray(times) || times.length === 0) {
    return "Invalid";
  }

  let total = 0;

  for (let i = 0; i < times.length; i++) {
    //cake to every type 
    if (typeof times[i] !== "number") {
      return "Invalid";
    }

    total += times[i];
  }

  return total / times.length;
}

// const apiTime =[4,65,67,45,67,45];
// console.log(averageResponseTime(apiTime));