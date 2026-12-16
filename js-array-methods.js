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

// console.log(menu);

menu.forEach((item) => {
  console.log(item.name, item.price);
});

const found = menu.find(item => item.id === "cheese");
console.log(found.name, found.price);

// 3번 풀이
const names = menu.map((item) => item.name);

// 4번 풀이
const filtered = menu.filter((item) => item.category === "set");

// 5번 풀이
const cart = [
  { product: menu.find(item => item.id === "cheese"), quantity: 2 },
  // { product: { id: "cheese", name: "치즈 세트", price: 9500, category: "set" }, quantity: 2 },
  { product: menu.find(item => item.id === "fries"), quantity: 1 },
];

const filteredNames = filtered.map((item) => item.name);

let total = 0;

cart.forEach((item) => {
  total += item.product.price * item.quantity;
});

console.log(total);

const query = prompt("상품 id를 입력해주세요.");

const found2 = menu.find(item => item.id === query);

if (found2 === undefined) {
  console.log("해당 상품을 찾을 수 없어요.");
} else {
  console.log(found2.name, found2.price);
}


const myForEach = (arr, func) => {
  for (const element of arr) {
    func(element);
  }
};

const myFind = (arr, func) => {
  // 실제 구현
};

const myMap = (arr, func) => {
  // 실제 구현
};

const myFilter = (arr, func) => {
  // 실제 구현
};

// 테스트해본 흔적
menu.forEach((item) => { console.log(item.name, item.price); });
myForEach(menu, (item) => { console.log(item.name, item.price); });
