import Item from "./Item";
import { useState } from "react";
export default function PackingList({
  items,
  onDeletingItems,
  toggleItems,
  clearItems,
}) {
  const [sortBy, setSortBy] = useState("input");

  let sortedItems;

  if (sortBy === "input") sortedItems = items;
  if (sortBy === "description")
    sortedItems = items
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  if (sortBy === "status")
    sortedItems = items
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));

  return (
    <div className="list">
      <ul>
        {sortedItems.map((item) => (
          <Item
            item={item}
            key={item.id}
            onDeletingItems={onDeletingItems}
            toggleItems={toggleItems}
          />
        ))}
      </ul>

      <div className="actions">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input">SORT BY FREEDOM</option>
          <option value="description">SORT BY PROSPERITY</option>
          <option value="status">SORT BY DEMOCRACY</option>
        </select>
        <button onClick={() => clearItems()}>Coward</button>
      </div>
    </div>
  );
}
