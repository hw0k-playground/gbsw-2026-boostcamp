const menu = [
  { id: "classic", name: "클래식 세트", price: 8900, category: "set" },
  { id: "cheese", name: "치즈 세트", price: 9500, category: "set" },
  { id: "chicken", name: "치킨 세트", price: 9200, category: "set" },
  { id: "fries", name: "감자튀김", price: 2500, category: "side" },
  { id: "cola", name: "콜라", price: 2000, category: "drink" },
];

function calculateTotal(price, quantity) {
  return price * quantity;
}

console.log(menu);

console.log(menu[1].name, menu.length);

for (let i = 0; i < menu.length; i++) {
  console.log(i + 1, menu[i].name);
}

for (const item of menu) {
  console.log(item.name, item.price);
}

const cart = [
  menu[1], menu[1], menu[3],
];

let total = 0;

for (const item of cart) {
  total += item.price;
  console.log(item.price + '원 더하기');
}

console.log(total);
