const price = 8900;
const quantityInput = prompt("클래식 세트를 몇 개 주문할까요?");

console.log("입력한 수량", quantityInput);

const calculateTotal = (price, quantity) => price * quantity;

if (quantityInput === null) {
  // 취소 눌렀을 때
  console.log("취소");
} else {
  // 확인 눌렀을 때
  console.log("확인");

  const quantity = Number(quantityInput);
  
  if (Number.isInteger(quantity) && quantity >= 1 && quantity <= 10) {
    let total = calculateTotal(price, quantity);
    if (quantity >= 3) {
      total -= 1000;
    }
    console.log("합계", total);

    if (confirm("합계 " + total + "원. 주문할까요?")) {
      console.log("주문 성공");

      for (let i = 0; i < quantity; i++) {
        console.log("주문 번호", i + 1);
      }
    } else {
      console.log("주문 취소");
    }
  } else {
    console.log("다시 입력");
  }
}

// 수량이 1~10 사이의 정수