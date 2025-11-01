export interface ProductImage {
  Image_ID: number;
  Image_URL: string;
  image_url: string;
  MainImage: boolean;
  Product_ID: number;
  position: string;
  sort_order: number;
  title: string;
}

export interface ProductMark {
  Mark_Name: string;
  color_code: string;
}

export interface Product {
  id: number;
  images: ProductImage[];
  marks: ProductMark[];
  name: string;
  old_price: number | null;
  price: number;
}

export interface Category {
  Category_ID: number;
  Category_Image: string | null;
  Category_Name: string;
  category_images: any[] | null;
  parent_category_id: number | null;
  sort_order: number;
}

export interface ApiResponse {
  products: Product[];
  categories: Category[];
}