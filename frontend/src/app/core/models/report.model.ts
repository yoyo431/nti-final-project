export interface IReportProduct{
    product:string;
    name:string;
    qty:number;
    total:number;
}
export interface ISalesReport{
    from:string;
    to:string;
    ordersCount:number;
    totalItems:number;
    totalSales:number;
    products:IReportProduct[];
}
