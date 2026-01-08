export default function Checkout() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Checkout</h2>
      <button onClick={() => alert("Fake payment successful")}>Pay Now</button>
    </div>
  );
}
