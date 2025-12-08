export default function ProductCard({ product, close }) {
  return (
    <div style={{
      padding: "20px",
      background: "#111113",
      borderRadius: "10px",
      maxWidth: "500px",
      textAlign: "center"
    }}>
      <img src={product.image} alt={product.name} style={{ maxWidth: "100%", marginBottom: "15px" }} />
      <h2 style={{ color: "#00f0ff", marginBottom: "10px" }}>{product.name}</h2>
      <p style={{ marginBottom: "15px" }}>{product.price}</p>
      <p style={{ color: "#e5e5e5", marginBottom: "20px" }}>{product.description}</p>
      <button 
        onClick={close} 
        style={{ 
          padding: "8px 12px", borderRadius: "5px", border: "none", 
          background: "#00f0ff", color: "#0c0c0e", cursor: "pointer" 
        }}
      >
        Закрыть
      </button>
    </div>
  );
}
