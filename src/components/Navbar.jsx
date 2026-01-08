export default function Navbar({ setPage, cartCount }) {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px",
      background: "#000",
      color: "#fff"
    }}>
      <h2>EZ Store</h2>
      <div>
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("cart")}>Cart ({cartCount})</button>
        <button onClick={() => setPage("checkout")}>Checkout</button>
      </div>
    </nav>
  );
}
