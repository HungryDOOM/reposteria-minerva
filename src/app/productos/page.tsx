import { products } from "@/db/productos";
import MainNavBar from "@/components/navbar/MainNavBar/MainNavBar";
import ProductCard from "@/components/product/ProductCard";

export default function ProductsPage() {
  return (
    <main>
      <MainNavBar />
      <div className="w-1/2 m-auto">
        <div className=" grid grid-flow-row gap-2 grid-cols-3">
          {products.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                price={product.price}
                imageUrl={product.imageUrl}
              />
          ))}
        </div>
      </div>
    </main>
  );
};
