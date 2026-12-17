import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart-service';
import { AuthService } from '../../core/services/auth-service';
import { ICart } from '../../core/models/cart.model';
import { env } from '../../../../environment/env';

@Component({
  imports: [RouterLink],
  selector: 'app-cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart implements OnInit{
  private _cartService = inject(CartService);
  private _authService = inject(AuthService);
  private _router = inject(Router);
  private _cdr = inject(ChangeDetectorRef);
  cart!:ICart;
  staticURL = env.staticURL;

  ngOnInit(): void {
    this._cartService.getCart().subscribe({
      next:(res)=>{
        this.cart = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }

  updateQty(productId:string, qty:string){
    this._cartService.updateQty(productId, Number(qty)).subscribe({
      next:(res)=>{
        this.cart = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }

  removeItem(productId:string){
    this._cartService.removeItem(productId).subscribe({
      next:(res)=>{
        this.cart = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }

  checkout(){
    if(this._authService.checkIfLogedInWithRole('user')){
      this._router.navigate(['/checkout']);
    }else{
      alert('please login first');
      this._router.navigate(['/login']);
    }
  }
}
