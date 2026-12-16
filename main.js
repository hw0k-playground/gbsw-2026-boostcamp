const menuName = "클래식 세트2";
const price = 8900;
let quantity = 1;
const isTakeout = true;

console.log("메뉴", menuName);
console.log("가격", price);
console.log("수량", quantity);
console.log("포장 주문", isTakeout);

quantity = 2;

console.log("수량", quantity);

const total = price * quantity;

console.log("합계", total);

console.log(typeof 2);
console.log(typeof "2");
console.log(typeof isTakeout);

console.log("------");

console.log("2" + 1);
console.log(Number("2") + 1);
