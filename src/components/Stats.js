export default function Stats({ items }) {
  const total = items.length;
  const packed = items.filter((item) => item.packed).length;
  const percentage = total === 0 ? 0 : Math.round((packed / total) * 100);
  return (
    <footer className="stats">
      <em>
        {percentage < 100 ? (
          <>
            You will have {total} items on your list, and you already packed{" "}
            {packed} ({percentage}%)
          </>
        ) : (
          <>You are ready to go</>
        )}
      </em>
    </footer>
  );
}
