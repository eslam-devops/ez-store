export default function ProductCard({ product, addToCart }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "8px" }}>
      <img src={product.image} alt={product.name} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}
