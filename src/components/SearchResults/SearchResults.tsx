import type { Product } from "../../models/interfaces";

interface Props {
  products: Product[];
}

const SearchResults = ({ products }: Props) => (
  <ul className="search__results">
    {products.map((product) => {
      const mainImage =
        product.images.find((i) => i.MainImage)?.Image_URL ??
        product.images.find((i) => i.Image_URL)?.Image_URL ??
        product.images.find((i) => i.image_url)?.image_url ??
        "#";

      const discount =
        product.old_price && product.old_price > product.price
          ? Math.round(
              ((product.old_price - product.price) / product.old_price) * 100
            )
          : null;

      return (
        <li className="search__result" key={product.id}>
          <img
            className="search__img"
            src={mainImage}
            alt={product.name}
            width={52}
            height={52}
          />
          <div className="search__wrapper">
            <p className="search__title">{product.name}</p>
            <div className="search__price">
              <p className="search__actual">{product.price} ₽</p>
              {product.old_price && (
                <>
                  <p className="search__old">{product.old_price} ₽</p>
                  {discount !== null && (
                    <p className="search__discount">-{discount}%</p>
                  )}
                </>
              )}
            </div>
          </div>
        </li>
      );
    })}
  </ul>
);

export default SearchResults;
