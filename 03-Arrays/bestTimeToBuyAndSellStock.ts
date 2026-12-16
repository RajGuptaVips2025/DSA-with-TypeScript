// the problem is solved in the time complexity of O(n) and O(1) space complexity
const bestTimeToBuyAndSellStock = (prices: number[]): number => {
    let price: number = prices[0]!;
    let profit: number = 0;

    for (let i = 0; i < prices.length; i++) {
        let cost = prices[i]! - price;
        profit = Math.max(profit, cost);
        price = Math.min(price, prices[i]!);
    }

    return profit;
};

const prices = [7, 6, 4, 3, 1];
console.log(bestTimeToBuyAndSellStock(prices));
