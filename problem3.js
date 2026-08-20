 function calculateAiCost(tokensUsed) {
 if(typeof tokensUsed !=='number' || tokensUsed<=0){
  return 'Invalid'
 }
 const rateOfToken = 5;
 const startCount = tokensUsed - 500;
 const tokenForMoney = startCount / 100;
 const forRate = Math.floor(tokenForMoney);
 const cost = forRate * rateOfToken;
 return cost;

}



// const used = 687;
// console.log(calculateAiCost(used));