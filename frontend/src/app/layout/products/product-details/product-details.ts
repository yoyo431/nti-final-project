import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../../core/services/product-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IProduct } from '../../../core/models/product.model';
import { env } from '../../../../../environment/env';
import { Product } from '../product/product';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../core/services/cart-service';
import { Testimonials } from '../testimonials/testimonials';

@Component({
  imports: [Product,FormsModule,Testimonials,RouterLink],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit{
  private _productService = inject(ProductService);
  private _cartService = inject(CartService);
  private _activeRoute = inject(ActivatedRoute);
  private _cdr = inject(ChangeDetectorRef);
  myProduct!:IProduct;
  relatedProducts!:IProduct[];
  qty = 1;
  added = false;

  staticURL = env.staticURL;
  ngOnInit(): void {
this._activeRoute.paramMap.subscribe(route=>{
const slug =  route.get('slug');

 if(slug){
   this._productService.getProductBySlug(slug).subscribe({
    next:(res)=>{
      this.myProduct = res.data;
      this.qty = 1;
      this.added = false;
      this._cdr.detectChanges();
      console.log(this.myProduct);
    },
    error:(err)=>{
console.log(err);
    }
   });

   this._productService.getRelatedProducts(slug).subscribe({
    next:(res)=> {
      this.relatedProducts = res.data;
      this._cdr.detectChanges();
    },
    error:(err)=> console.log(err)
   })
  }
})
  }

  addToCart(){
    this._cartService.addToCart(this.myProduct, this.qty).subscribe({
      next:(res)=>{
        this.added = true;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
}
