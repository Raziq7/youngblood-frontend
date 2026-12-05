export type Category={_id:string;name:string;slug:string;description?:string};
export type ProductImage={_id?:string;url:string;publicId?:string;alt?:string};
export type Product={_id:string;name:string;slug:string;description:string;shortDescription:string;price:number;originalPrice?:number|null;category:Category|string;images:ProductImage[];primaryImageIndex:number;inStock:boolean;bestSeller:boolean;newArrival:boolean;specifications?:Record<string,string>;createdAt:string;updatedAt:string};
export type PaginatedProducts={items:Product[];total:number;page:number;pages:number};
