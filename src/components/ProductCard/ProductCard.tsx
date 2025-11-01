import type { Product } from "../../models/interfaces";
import "../../styles/style.css";
import spriteUrl from "../../assets/sprite.svg";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const mainImage =
    product.images.find((i) => i.MainImage)?.Image_URL ??
    product.images.find((i) => i.Image_URL)?.Image_URL ??
    product.images.find((i) => i.image_url)?.image_url ??
    "#";

  const discount = product.old_price
    ? Math.round(
        ((product.old_price - product.price) / product.old_price) * 100
      )
    : null;

  return (
    <li className="products__item">
      <svg className="products__icon" width="20" height="20">
        <use href={`${spriteUrl}#heart`}></use>
      </svg>
      {/* Для активного лайка:
      <svg className="products__icon products__icon--filled" width="20" height="20">
        <use href={`${spriteUrl}#heart-filled`}></use>
      </svg> */}
      <div className="products__tags">
        {product.marks.map((mark, index) => (
          <div
            className="products__tag"
            key={index}
            style={{ backgroundColor: mark.color_code }}
          >
            {mark.Mark_Name.toUpperCase()}
          </div>
        ))}
      </div>
      <div className="products__balls">
        <div className="products__ball"></div>
        <div className="products__ball products__ball--active"></div>
        <div className="products__ball"></div>
      </div>
      <img
        className="products__img"
        src={mainImage}
        alt="Изображение товара"
        width={187}
        height={187}
      />
      <div className="products__wrapper">
        <div className="products__info">
          <div className="products__price">
            <p className="products__actual">{product.price} ₽</p>
            {product.old_price && (
              <>
                <p className="products__old">{product.old_price} ₽</p>
                <p className="products__discount">-{discount}%</p>
              </>
            )}
          </div>
          <p className="products__title">{product.name}</p>
        </div>
        <button className="products__btn" type="button">
          Выбрать
        </button>
      </div>
    </li>
  );
};

export default ProductCard;
