import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ProductService } from '../../core/services/product-service';
import { IProduct } from '../../core/models/product.model';
import { Product } from './product/product';
import { Subscription } from 'rxjs';

@Component({
  imports: [Product,FormsModule],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit,OnDestroy{
  private _productService = inject(ProductService);
  private _cdr = inject(ChangeDetectorRef);
  private subscriptions= new Subscription();
  products!:IProduct[];

  ngOnInit(): void {
   const getProductsSub = this._productService.getAllProducts().subscribe({
      next:(res)=> {
        this.products = res.data
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
    this.subscriptions.add(getProductsSub);
  }

  onSearch(searchForm:NgForm){
    const searchSub = this._productService.getFilteredProducts('', '', searchForm.value.search).subscribe({
      next:(res)=> {
        this.products = res.data
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
    this.subscriptions.add(searchSub);
  }

    ngOnDestroy(): void {
   console.log('bye');
   this.subscriptions.unsubscribe();
  }
}
