import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PageService } from '../../core/services/page-service';
import { IPage } from '../../core/models/page.model';

@Component({
  imports: [],
  selector: 'app-page',
  styleUrl: './page.css',
  templateUrl: './page.html',
})
export class Page implements OnInit{
  private _pageService = inject(PageService);
  private _activeRoute = inject(ActivatedRoute);
  private _cdr = inject(ChangeDetectorRef);
  page!:IPage;

  ngOnInit(): void {
    this._activeRoute.paramMap.subscribe(route=>{
      const slug = route.get('slug');
      if(slug){
        this._pageService.getPageBySlug(slug).subscribe({
          next:(res)=>{
            this.page = res.data;
            this._cdr.detectChanges();
          },
          error:(err)=> console.log(err)
        })
      }
    })
  }
}
