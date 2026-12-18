import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { PageService } from '../../core/services/page-service';
import { IPage } from '../../core/models/page.model';
@Component({
  imports: [FormsModule],
  selector: 'app-pages',
  styleUrl: './pages.css',
  templateUrl: './pages.html',
})
export class Pages implements OnInit{
  private _pageService = inject(PageService);
  private _cdr = inject(ChangeDetectorRef);
  pages!:IPage[];
  selectedPage!:IPage | null;
  saved = false;
  ngOnInit(): void {
    this._pageService.getAllPages().subscribe({
      next:(res)=>{
        this.pages = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
  selectPage(slug:string){
    this._pageService.getPageBySlug(slug).subscribe({
      next:(res)=>{
        this.selectedPage = res.data;
        this.saved = false;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
  onSubmit(pageForm:NgForm){
    if(this.selectedPage){
      this._pageService.updatePage(this.selectedPage.slug, pageForm.value).subscribe({
        next:(res)=>{
          this.saved = true;
          this._cdr.detectChanges();
        },
        error:(err)=> console.log(err)
      })
    }
  }
}
