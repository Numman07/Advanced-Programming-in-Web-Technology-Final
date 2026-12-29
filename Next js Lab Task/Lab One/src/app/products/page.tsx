import { products } from "@/data/products";
import ProductCard from "@/custom_components/ProductCard";

export default function ProductsPage() {
  return (
    <div>
      <h1>Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
