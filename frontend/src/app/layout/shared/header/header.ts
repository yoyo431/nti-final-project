import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';
import { CategoryService } from '../../../core/services/category-service';
import { ICategory } from '../../../core/models/category.model';
import { SettingService } from '../../../core/services/setting-service';

@Component({
  imports: [RouterLink,RouterLinkActive],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header implements OnInit{
  name=''
  navOpen = false;
  menuOpen = false;
  categories!:ICategory[];
  siteName = '';
  ngOnInit(): void {
    this._authService.getUserData().subscribe(data=>{
      if(data){
        this.name = data.name
      }else{
        this.name = '';
      }
      this._cdr.detectChanges();
    })

    this._categoryService.getCategories().subscribe({
      next:(res)=>{
        this.categories = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })

    this._settingService.getSetting().subscribe({
      next:(res)=>{
        this.siteName = res.data.siteName;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
  private _authService = inject(AuthService);
  private _categoryService = inject(CategoryService);
  private _settingService = inject(SettingService);
  private _cdr = inject(ChangeDetectorRef);

 logout(){
  this._authService.logout();
 }
}
