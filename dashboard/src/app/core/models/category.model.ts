export interface ICategory{
    _id:string;
    name:string;
    slug:string;
    imgURL:string;
    isShown:boolean;
}
export interface ISubcategory{
    _id:string;
    name:string;
    slug:string;
    category:ICategory;
    isShown:boolean;
}
export interface ICategoryDetails{
    category:ICategory;
    subcategories:ISubcategory[];
}
