function maxStockProfit(prices) {
  let minPrice = prices[0];
  let maxProfit = 0;
  let i = 0;

  while (prices[i] !== undefined) {
    if (prices[i] < minPrice) {
      minPrice = prices[i];
    } else {
      let profit = prices[i] - minPrice;
      if (profit > maxProfit) maxProfit = profit;
    }
    i++;
  }
  return maxProfit;
}
