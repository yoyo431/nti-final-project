import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CategoryService } from '../../core/services/category-service';
import { ProductService } from '../../core/services/product-service';
import { ICategoryDetails } from '../../core/models/category.model';
import { IProduct } from '../../core/models/product.model';
import { Product } from '../products/product/product';

@Component({
  imports: [Product,RouterLink],
  selector: 'app-category',
  styleUrl: './category.css',
  templateUrl: './category.html',
})
export class Category implements OnInit{
  private _categoryService = inject(CategoryService);
  private _productService = inject(ProductService);
  private _activeRoute = inject(ActivatedRoute);
  private _cdr = inject(ChangeDetectorRef);
  categoryDetails!:ICategoryDetails;
  products!:IProduct[];
  subSlug = '';

  ngOnInit(): void {
    this._activeRoute.paramMap.subscribe(route=>{
      const slug = route.get('slug');
      this.subSlug = route.get('subSlug') || '';

      if(slug){
        this._categoryService.getCategoryBySlug(slug).subscribe({
          next:(res)=>{
            this.categoryDetails = res.data;
            this._cdr.detectChanges();
          },
          error:(err)=> console.log(err)
        })

        this._productService.getFilteredProducts(slug, this.subSlug, '').subscribe({
          next:(res)=>{
            this.products = res.data;
            this._cdr.detectChanges();
          },
          error:(err)=> console.log(err)
        })
      }
    })
  }
}
