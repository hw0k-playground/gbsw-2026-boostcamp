import { formatPrice } from "./format-price";

export default function MenuCard({ item }) {
  const { name, price, description = '상품 설명을 준비 중이에요.', soldOut } = item;
  return (
    <div className="menu-card">
      <h2>{name}</h2>
      <p>{formatPrice(price)}</p>
      <p>{description}</p>
      {soldOut && <p>품절</p>}
      <button disabled={soldOut}>{soldOut ? "주문 불가" : "담기"}</button>
    </div>
  );
}