export interface ILoginData{
    email:string;
    password:string;
}
export interface ISignupData{
    name:string;
    email:string;
    phone:string;
    password:string;
}
export interface IDecodedToken{
    _id:string;
    name:string;
    role:string;
    exp:number;
}
