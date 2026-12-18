import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CategoryService } from '../../core/services/category-service';
import { ICategory } from '../../core/models/category.model';
import { env } from '../../../../environment/env';
@Component({
  imports: [FormsModule],
  selector: 'app-categories',
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories implements OnInit{
  private _categoryService = inject(CategoryService);
  private _cdr = inject(ChangeDetectorRef);
  categories!:ICategory[];
  staticURL = env.staticURL;
  editId = '';
  private img!:File | null;
  ngOnInit(): void {
    this.getCategories();
  }
  getCategories(){
    this._categoryService.getAllCategoriesForAdmin().subscribe({
      next:(res)=>{
        this.categories = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
  onFileChange(event:any){
    this.img = event.target.files[0];
  }
  onSubmit(categoryForm:NgForm){
    const formData = new FormData();
    formData.append('name', categoryForm.value.name);
    formData.append('isShown', categoryForm.value.isShown);
    if(this.img){
      formData.append('img', this.img);
    }
    if(this.editId){
      this._categoryService.updateCategory(this.editId, formData).subscribe({
        next:(res)=>{
          this.cancelEdit(categoryForm);
          this.getCategories();
        },
        error:(err)=> console.log(err)
      })
    }else{
      this._categoryService.addCategory(formData).subscribe({
        next:(res)=>{
          this.cancelEdit(categoryForm);
          this.getCategories();
        },
        error:(err)=> console.log(err)
      })
    }
  }
  startEdit(category:ICategory, categoryForm:NgForm){
    this.editId = category._id;
    categoryForm.setValue({name:category.name, isShown:category.isShown});
  }
  cancelEdit(categoryForm:NgForm){
    this.editId = '';
    this.img = null;
    categoryForm.resetForm({isShown:true});
  }
  toggleShown(category:ICategory){
    const formData = new FormData();
    formData.append('isShown', String(!category.isShown));
    this._categoryService.updateCategory(category._id, formData).subscribe({
      next:(res)=> this.getCategories(),
      error:(err)=> console.log(err)
    })
  }
  deleteCategory(id:string){
    if(confirm('are you sure?')){
      this._categoryService.deleteCategory(id).subscribe({
        next:(res)=> this.getCategories(),
        error:(err)=> console.log(err)
      })
    }
  }
}
