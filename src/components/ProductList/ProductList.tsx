import { useState } from "react";
import type { Product } from "../../models/interfaces";
import ProductCard from "../ProductCard/ProductCard";

interface ProductListProps {
  products: Product[];
}

const PAGE_SIZE = 12;

const ProductList = ({ products }: ProductListProps) => {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const visibleProducts = products.slice(0, visibleCount);
  const more = visibleCount < products.length;
  const handleMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  return (
    <>
      <ul className="products">
        {visibleProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
        {more && <button className="products__more" type="button" onClick={handleMore}>
        Показать ещё</button>}
      </ul>
      
    </>
  );
};

export default ProductList;
