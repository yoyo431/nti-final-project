export interface IOrderItem{
    product:string;
    name:string;
    qty:number;
    price:number;
}
export interface IOrder{
    _id:string;
    user:any;
    items:IOrderItem[];
    addressId:string;
    address:string;
    phone:string;
    total:number;
    status:string;
    createdAt:string;
}
