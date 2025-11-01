import "../../styles/style.css";
import bannerImg from "../../assets/banner.png";
import { useEffect, useState } from "react";
import { fetchMainProducts } from "../../api/ProductsApi";
import type { Product, Category } from "../../models/interfaces";
import CategoryList from "../../components/CategoryList/CategoryList";
import ProductList from "../../components/ProductList/ProductList";

function MainPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchMainProducts();
      setProducts(data.products);
      setCategories(data.categories);
    };

    fetchData();
  }, []);

  return (
    <>
      <div className="main__wrapper">
        <img
          className="main__banner"
          src={bannerImg}
          alt="Рекламный баннер"
          width={350}
          height={140}
        />
        <div className="main__balls">
          <div className="main__ball main__ball--active"></div>
          <div className="main__ball"></div>
          <div className="main__ball"></div>
        </div>
      </div>
      <CategoryList categories={categories} />
      <ProductList products={products} />
    </>
  );
}

export default MainPage;
