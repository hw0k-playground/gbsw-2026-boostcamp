const menu = [
  { id: "classic", name: "클래식 세트", price: 8900, category: "set" },
  { id: "cheese", name: "치즈 세트", price: 9500, category: "set" },
  { id: "fries", name: "감자튀김", price: 2500, category: "side" },
];

const cart = [
  { product: menu[0], quantity: 2 },
];

const before = document.querySelector("#before");
const after = document.querySelector("#after");
const searchResult = document.querySelector("#search-result");

function showCart(element, items) {
  const lines = items.map((item) => item.product.name + " " + item.quantity + "개");
  element.textContent = lines.join("\n");
}

showCart(before, cart);

const [{ name, price }] = menu;
console.log(name, price);

const [firstMenu, secondMenu] = menu;
console.log(firstMenu.name, secondMenu.name);

const updatedItem = { ...cart[0], quantity: 3 };

const cartWithFries = [...cart, { product: menu[2], quantity: 1 }];

const target = menu.find(item => item.id === "cheese");

console.log(target?.name);
