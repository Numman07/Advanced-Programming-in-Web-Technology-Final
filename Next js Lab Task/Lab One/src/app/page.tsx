import { products } from "@/data/products";

export default function HomePage() {
  const totalProducts = products.length;
  const activeProducts = products.filter(
    (product) => product.isActive
  ).length;
  const totalStock = products.reduce(
    (sum, product) => sum + product.stock,
    0
  );

  return (
    <div>
      <h1 style={{ fontSize: "var(--heading-size)" }}>
        Product Inventory Dashboard
      </h1>
      <p>Manage your products easily in one place.</p>

      <div className="stats">
        <div className="stat-box">
          <h2>{totalProducts}</h2>
          <p>Total Products</p>
        </div>
        <div className="stat-box">
          <h2>{activeProducts}</h2>
          <p>Active Products</p>
        </div>
        <div className="stat-box">
          <h2>{totalStock}</h2>
          <p>Total Stock</p>
        </div>
      </div>
    </div>
  );
}
