import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../../core/services/product-service';
import { CategoryService } from '../../../core/services/category-service';
import { ICategory, ISubcategory } from '../../../core/models/category.model';
@Component({
  imports: [ReactiveFormsModule,RouterLink],
  selector: 'app-product-form',
  styleUrl: './product-form.css',
  templateUrl: './product-form.html',
})
export class ProductForm implements OnInit{
  private _productService = inject(ProductService);
  private _categoryService = inject(CategoryService);
  private _activeRoute = inject(ActivatedRoute);
  private _router = inject(Router);
  private _cdr = inject(ChangeDetectorRef);
  categories!:ICategory[];
  subcategories:ISubcategory[] = [];
  editId = '';
  private img!:File;
  productForm = new FormGroup({
    name: new FormControl('', Validators.required),
    desc: new FormControl(''),
    price: new FormControl(0, Validators.required),
    stock: new FormControl(0, Validators.required),
    season: new FormControl('all'),
    category: new FormControl('', Validators.required),
    subcategory: new FormControl('', Validators.required),
    isAvailable: new FormControl(true),
    isNewArrival: new FormControl(false),
    isBestSeller: new FormControl(false)
  })
  ngOnInit(): void {
    this._categoryService.getAllCategoriesForAdmin().subscribe({
      next:(res)=>{
        this.categories = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
    this._categoryService.getAllSubcategoriesForAdmin().subscribe({
      next:(res)=>{
        this.subcategories = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
    const id = this._activeRoute.snapshot.paramMap.get('id');
    if(id){
      this.editId = id;
      this._productService.getAllProductsForAdmin().subscribe({
        next:(res)=>{
          const product = res.data.find(p=> p._id == id);
          if(product){
            let categoryId = '';
            if(product.category){
              categoryId = product.category._id;
            }
            let subcategoryId = '';
            if(product.subcategory){
              subcategoryId = product.subcategory._id;
            }
            this.productForm.patchValue({
              name: product.name,
              desc: product.desc,
              price: product.price,
              stock: product.stock,
              season: product.season,
              category: categoryId,
              subcategory: subcategoryId,
              isAvailable: product.isAvailable,
              isNewArrival: product.isNewArrival,
              isBestSeller: product.isBestSeller
            });
            this._cdr.detectChanges();
          }
        },
        error:(err)=> console.log(err)
      })
    }
  }
  filteredSubcategories(){
    const categoryId = this.productForm.value.category;
    return this.subcategories.filter(s=> s.category && s.category._id == categoryId);
  }
  onFileChange(event:any){
    this.img = event.target.files[0];
  }
  onSubmit(){
    const formData = new FormData();
    const values:any = this.productForm.value;
    for(const key in values){
      formData.append(key, values[key]);
    }
    if(this.img){
      formData.append('img', this.img);
    }
    if(this.editId){
      this._productService.updateProduct(this.editId, formData).subscribe({
        next:(res)=>{
          alert(res.message);
          this._router.navigate(['/dashboard/products']);
        },
        error:(err)=> console.log(err)
      })
    }else{
      this._productService.addProduct(formData).subscribe({
        next:(res)=>{
          alert(res.message);
          this._router.navigate(['/dashboard/products']);
        },
        error:(err)=> console.log(err)
      })
    }
  }
}
