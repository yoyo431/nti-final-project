import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { OrderService } from '../../core/services/order-service';
import { IOrder } from '../../core/models/order.model';
@Component({
  imports: [],
  selector: 'app-orders',
  styleUrl: './orders.css',
  templateUrl: './orders.html',
})
export class Orders implements OnInit{
  private _orderService = inject(OrderService);
  private _cdr = inject(ChangeDetectorRef);
  orders!:IOrder[];
  statusList!:string[];
  private currentFilter = '';
  ngOnInit(): void {
    this._orderService.getStatusList().subscribe({
      next:(res)=>{
        this.statusList = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
    this.getOrders('');
  }
  getOrders(status:string){
    this.currentFilter = status;
    this._orderService.getAllOrders(status).subscribe({
      next:(res)=>{
        this.orders = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
  changeStatus(id:string, status:string){
    this._orderService.changeStatus(id, status).subscribe({
      next:(res)=> this.getOrders(this.currentFilter),
      error:(err)=> this.getOrders(this.currentFilter)
    })
  }
}
