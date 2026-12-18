import { menuItems } from "./menu-data";
import { MenuHeading as Heading } from "./MenuHeading";
import MenuList from "./MenuList";

export default function App() {
  const showSoldOut = true;
  const items = showSoldOut ? menuItems : menuItems.filter((item) => !item.soldOut);
  return (
    <div className="menu-page">
      <Heading title="주문할 메뉴" />
      <MenuList items={items} />
    </div>
  );
}
