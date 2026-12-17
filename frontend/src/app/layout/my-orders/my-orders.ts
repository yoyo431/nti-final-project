import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../core/services/order-service';
import { IOrder } from '../../core/models/order.model';

@Component({
  imports: [RouterLink],
  selector: 'app-my-orders',
  styleUrl: './my-orders.css',
  templateUrl: './my-orders.html',
})
export class MyOrders implements OnInit{
  private _orderService = inject(OrderService);
  private _cdr = inject(ChangeDetectorRef);
  orders!:IOrder[];

  ngOnInit(): void {
    this.getOrders();
  }

  getOrders(){
    this._orderService.getMyOrders().subscribe({
      next:(res)=>{
        this.orders = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }

  cancelOrder(id:string){
    if(confirm('are you sure you want to cancel this order?')){
      this._orderService.cancelMyOrder(id).subscribe({
        next:(res)=> this.getOrders(),
        error:(err)=> console.log(err)
      })
    }
  }
}
