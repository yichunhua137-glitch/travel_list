import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";

export default function App() {
  const [items, setItems] = useState([]);

  function hanldeItems(items) {
    setItems((currentItems) => [...currentItems, items]);
  }
  function onDeletingItems(id) {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
  }
  function toggleItems(id) {
    setItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item,
      ),
    );
  }
  function clearItems() {
    const comfirmed = window.confirm(
      "Are you sure you want to betray SuperEarth?",
    );
    if (comfirmed) {
      setItems([]);
      alert("we will see you in the military court, traitor");
    }
    if (!comfirmed) {
      alert("do your best in the next mission");
    }
  }

  return (
    <div className="app">
      <Logo />
      <Form hanldeItems={hanldeItems} />
      <PackingList
        items={items}
        onDeletingItems={onDeletingItems}
        toggleItems={toggleItems}
        clearItems={clearItems}
      />
      <Stats items={items} />
    </div>
  );
}
