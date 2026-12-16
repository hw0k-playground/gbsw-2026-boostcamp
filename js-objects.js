const classicSet = {
  id: "classic",
  name: "클래식 세트",
  price: 8900,
  category: "set",
};

const cheeseSet = {
  id: "cheese",
  name: "치즈 세트",
  price: 9500,
  category: "set",
};

const cartItem = {
  product: classicSet,
  quantity: 2,
};

function calculateTotal(price, quantity) {
  return price * quantity;
}

console.log(classicSet.name);
console.log(classicSet.price);

console.log(cartItem.product.name, cartItem.quantity);

console.log(calculateTotal(cartItem.product.price, cartItem.quantity));

cartItem.quantity = 3;

console.log(calculateTotal(cartItem.product.price, cartItem.quantity));