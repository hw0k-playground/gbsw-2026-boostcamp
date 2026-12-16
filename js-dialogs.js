alert("클래식 세트 주문을 시작합니다.");

const quantityInput = prompt("클래식 세트를 몇 개 주문할까요?");
const shouldOrder = confirm("이대로 주문할까요?");

console.log("수량과 주문 확인", quantityInput, shouldOrder);
