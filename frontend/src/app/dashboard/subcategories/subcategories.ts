import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CategoryService } from '../../core/services/category-service';
import { ICategory, ISubcategory } from '../../core/models/category.model';
@Component({
  imports: [FormsModule],
  selector: 'app-subcategories',
  styleUrl: './subcategories.css',
  templateUrl: './subcategories.html',
})
export class Subcategories implements OnInit{
  private _categoryService = inject(CategoryService);
  private _cdr = inject(ChangeDetectorRef);
  categories!:ICategory[];
  subcategories!:ISubcategory[];
  editId = '';
  ngOnInit(): void {
    this._categoryService.getAllCategoriesForAdmin().subscribe({
      next:(res)=>{
        this.categories = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
    this.getSubcategories();
  }
  getSubcategories(){
    this._categoryService.getAllSubcategoriesForAdmin().subscribe({
      next:(res)=>{
        this.subcategories = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
  onSubmit(subForm:NgForm){
    if(this.editId){
      this._categoryService.updateSubcategory(this.editId, subForm.value).subscribe({
        next:(res)=>{
          this.cancelEdit(subForm);
          this.getSubcategories();
        },
        error:(err)=> console.log(err)
      })
    }else{
      this._categoryService.addSubcategory(subForm.value).subscribe({
        next:(res)=>{
          this.cancelEdit(subForm);
          this.getSubcategories();
        },
        error:(err)=> console.log(err)
      })
    }
  }
  startEdit(sub:ISubcategory, subForm:NgForm){
    this.editId = sub._id;
    let categoryId = '';
    if(sub.category){
      categoryId = sub.category._id;
    }
    subForm.setValue({name:sub.name, category:categoryId, isShown:sub.isShown});
  }
  cancelEdit(subForm:NgForm){
    this.editId = '';
    subForm.resetForm({category:'', isShown:true});
  }
  toggleShown(sub:ISubcategory){
    this._categoryService.updateSubcategory(sub._id, {isShown:!sub.isShown}).subscribe({
      next:(res)=> this.getSubcategories(),
      error:(err)=> console.log(err)
    })
  }
  deleteSubcategory(id:string){
    if(confirm('are you sure?')){
      this._categoryService.deleteSubcategory(id).subscribe({
        next:(res)=> this.getSubcategories(),
        error:(err)=> console.log(err)
      })
    }
  }
}
