import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../core/services/user-service';
import { CartService } from '../../core/services/cart-service';
import { OrderService } from '../../core/services/order-service';
import { IUser } from '../../core/models/user.model';
import { ICart } from '../../core/models/cart.model';

@Component({
  imports: [RouterLink],
  selector: 'app-checkout',
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout implements OnInit{
  private _userService = inject(UserService);
  private _cartService = inject(CartService);
  private _orderService = inject(OrderService);
  private _router = inject(Router);
  private _cdr = inject(ChangeDetectorRef);
  user!:IUser;
  cart!:ICart;
  addressId = '';

  ngOnInit(): void {
    this._userService.getMyProfile().subscribe({
      next:(res)=>{
        this.user = res.data;
        const defaultAddress = this.user.addresses.find(a=> a.isDefault);
        if(defaultAddress){
          this.addressId = defaultAddress._id;
        }
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })

    this._cartService.getCart().subscribe({
      next:(res)=>{
        this.cart = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }

  placeOrder(){
    this._orderService.createOrder(this.addressId).subscribe({
      next:(res)=>{
        alert('order created successfully');
        this._router.navigate(['/my-orders']);
      },
      error:(err)=> console.log(err)
    })
  }
}
