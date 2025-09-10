import ProductCard from "../components/productCard";

// inside return
<div style={{ display: "flex", flexWrap: "wrap" }}>
  {products.map(p => (
    <ProductCard
      key={p.id}
      product={p}
      onAddToCart={handleAdd}
    />
  ))}
</div>
