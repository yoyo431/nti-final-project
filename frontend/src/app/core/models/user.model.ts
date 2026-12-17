export interface IAddress{
    _id:string;
    title:string;
    city:string;
    street:string;
    details:string;
    isDefault:boolean;
}
export interface IUser{
    _id:string;
    name:string;
    email:string;
    phone:string;
    role:string;
    addresses:IAddress[];
}
