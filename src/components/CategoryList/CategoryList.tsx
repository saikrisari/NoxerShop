import type { Category } from "../../models/interfaces";
import "../../styles/style.css";

interface CategoryListProps {
  categories: Category[];
}

const CategoryList = ({ categories }: CategoryListProps) => {
  return (
    <ul className="categories">
      {categories.map((c) => (
        <li className="categories__item" key={c.Category_ID}>
          <img
            className="categories__img"
            src={c.Category_Image ?? "#"}
            alt="Изображение категории"
            width={114}
            height={114}
          />
          <p className="categories__title">{c.Category_Name}</p>
        </li>
      ))}
    </ul>
  );
};

export default CategoryList;