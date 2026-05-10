export default function Item({ item, onDeletingItems, toggleItems }) {
  return (
    <li>
      <input
        type="checkbox"
        value={item.packed}
        onChange={() => toggleItems(item.id)}
      />
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>
      <button onClick={() => onDeletingItems(item.id)}>
        <img src="a.png" alt="helldiver" className="helldiverlogo2" />
      </button>
    </li>
  );
}
