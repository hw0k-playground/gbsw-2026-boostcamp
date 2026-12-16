const products = [
  { name: "클래식 세트", price: 8900 },
  { name: "치즈 세트", price: 9500 },
  { name: "치킨 세트", price: 9200 },
];

const menuName = document.querySelector("#menu-name");
console.log(menuName);

const card = document.querySelector(".menu-card");
console.log(card);

const price = document.querySelector("#menu-price");
console.log(price);

const showProduct = (product) => {
  menuName.textContent = product.name;
  price.textContent = product.price + "원";
};

showProduct(products[1]);

card.style.backgroundColor = 'antiquewhite';
card.classList.add("is-highlighted");

const span = document.createElement("span");
span.textContent = "추천 메뉴";
span.classList.add("badge");

card.append(span);
// card.prepend(span);
