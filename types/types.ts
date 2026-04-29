export type ItemProp = {
  label: string;
  value: string;
};

export type Product = {
  itemname: string;
  category: string;
  image: string;
  itemprops: ItemProp[];
};