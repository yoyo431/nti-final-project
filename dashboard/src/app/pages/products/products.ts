import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product-service';
import { IProduct } from '../../core/models/product.model';
import { env } from '../../../../environment/env';
@Component({
  imports: [RouterLink],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit{
  private _productService = inject(ProductService);
  private _cdr = inject(ChangeDetectorRef);
  products!:IProduct[];
  staticURL = env.staticURL;
  ngOnInit(): void {
    this.getProducts();
  }
  getProducts(){
    this._productService.getAllProductsForAdmin().subscribe({
      next:(res)=>{
        this.products = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
  deleteProduct(id:string){
    if(confirm('are you sure?')){
      this._productService.deleteProduct(id).subscribe({
        next:(res)=> this.getProducts(),
        error:(err)=> console.log(err)
      })
    }
  }
}
