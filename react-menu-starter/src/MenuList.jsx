import MenuCard from "./MenuCard";

export default function MenuList({ items }) {
  if (items.length === 0) {
    return <p>표시할 메뉴가 없어요.</p>;
  }
  return (
    <div className="menu-list">
      {items.length >= 1 && <MenuCard item={items[0]} />}
      {items.length >= 2 && <MenuCard item={items[1]} />}
      {items.length >= 3 && <MenuCard item={items[2]} />}
    </div>
  );
}
