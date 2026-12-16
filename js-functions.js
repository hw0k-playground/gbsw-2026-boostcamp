const classicTotal = 8900 * 2;
const cheeseTotal = 9500 * 1;
const chickenTotal = 9200 * 3;

console.log("클래식 세트", classicTotal);
console.log("치즈 세트", cheeseTotal);
console.log("치킨 세트", chickenTotal);

// function calculateTotal(price, quantity) {
//   return price * quantity;
// }

// const calculateTotal = (price, quantity) => {
//   return price * quantity;
// };

const calculateTotal = (price, quantity) => price * quantity;

const applyDiscount = (price, quantity) => {
  let total = price * quantity;
  if (quantity >= 3) {
    total -= 1000;
  }

  return total;
};

console.log(calculateTotal(8900, 2));
console.log(calculateTotal(9500, 1));
console.log(calculateTotal(9200, 3));

console.log(applyDiscount(8900, 2));
console.log(applyDiscount(9500, 1));
console.log(applyDiscount(9200, 3));

const classic = calculateTotal(8900, 2);
const cheese = calculateTotal(9500, 1);
const chicken = calculateTotal(9200, 3);

console.log(classic + cheese + chicken);
