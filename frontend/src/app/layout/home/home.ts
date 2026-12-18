import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { ProductService } from '../../core/services/product-service';
import { TestimonialService } from '../../core/services/testimonial-service';
import { IProduct } from '../../core/models/product.model';
import { ITestimonial } from '../../core/models/testimonial.model';
import { Product } from '../products/product/product';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../core/services/category-service';
import { ICategory } from '../../core/models/category.model';
import { env } from '../../../../environment/env';
import { SettingService } from '../../core/services/setting-service';
import { ISetting } from '../../core/models/setting.model';

@Component({
  imports: [Product,RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit,OnDestroy{
  private _productService = inject(ProductService);
  private _testimonialService = inject(TestimonialService);
  private _categoryService = inject(CategoryService);
  private _settingService = inject(SettingService);
  private _cdr = inject(ChangeDetectorRef);
  private subscriptions= new Subscription();
  newArrivals!:IProduct[];
  bestSellers!:IProduct[];
  testimonials!:ITestimonial[];
  categories!:ICategory[];
  setting!:ISetting;
  staticURL = env.staticURL;

  ngOnInit(): void {
    const newArrivalsSub = this._productService.getNewArrivals().subscribe({
      next:(res)=>{
        this.newArrivals = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })

    const bestSellersSub = this._productService.getBestSellers().subscribe({
      next:(res)=>{
        this.bestSellers = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })

    const testimonialsSub = this._testimonialService.getAccepted('').subscribe({
      next:(res)=>{
        this.testimonials = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })

    const categoriesSub = this._categoryService.getCategories().subscribe({
      next:(res)=>{
        this.categories = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })

    const settingSub = this._settingService.getSetting().subscribe({
      next:(res)=>{
        this.setting = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })

    this.subscriptions.add(settingSub);
    this.subscriptions.add(newArrivalsSub);
    this.subscriptions.add(categoriesSub);
    this.subscriptions.add(bestSellersSub);
    this.subscriptions.add(testimonialsSub);
  }

  heroBackground(){
    if(this.setting.heroImgURL){
      return `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${this.staticURL + this.setting.heroImgURL})`;
    }
    return '';
  }

  stars(rank:number){
    return '★'.repeat(rank) + '☆'.repeat(5 - rank);
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}
