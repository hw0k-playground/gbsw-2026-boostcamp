const price = 8900;
const quantityInput = document.querySelector("#quantity");
const totalElement = document.querySelector("#total");
const orderButtonElement = document.querySelector("#order-button");
const orderMessageElement = document.querySelector("#order-message");

function calculateTotal(unitPrice, quantity) {
  return unitPrice * quantity;
}

const printValue = () => {
  // console.log(quantityInput.value);
  orderMessageElement.textContent = "";
  const quantity = Number(quantityInput.value);
  if (Number.isInteger(quantity) && quantity >= 1 && quantity <= 10) {
    const total = calculateTotal(price, quantity);

    totalElement.textContent = "예상 합계 " + total + "원";
  } else {
    totalElement.textContent = "수량은 1~10 사이의 정수로 입력하세요.";
  }
}

const onClick = () => {
  const quantity = Number(quantityInput.value);
  orderMessageElement.textContent = "클래식 세트 " + quantity + "개, 합계 " + calculateTotal(price, quantity) + "원";
};

quantityInput.addEventListener('input', printValue);
orderButtonElement.addEventListener('click', onClick);

console.log(Number(quantityInput.value));
console.log(typeof quantityInput.value);
