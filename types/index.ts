export interface ItemProp {
  label: string;
  value: string;
}

export interface Product {
  itemname: string;
  category: string;
  image: string;
  itemprops: ItemProp[];
}

export interface CategoryStyle {
  textColor: string;
  bg: string;
  border: string;
  dot: string;
  gradient: string;
  hoverText: string;
}

export interface CategoryConfig {
  key: string;
  title: string;
  subtitle: string;
  style: CategoryStyle;
}

export interface GroupedCategory {
  category: string;
  products: Product[];
}
