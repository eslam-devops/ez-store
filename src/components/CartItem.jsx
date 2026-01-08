export default function CartItem({ item, removeFromCart }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "10px", borderBottom: "1px solid #ddd" }}>
      <span>{item.name}</span>
      <span>${item.price}</span>
      <button onClick={() => removeFromCart(item.id)}>Remove</button>
    </div>
  );
}
