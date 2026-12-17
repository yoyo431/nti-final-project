import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageService } from '../../../core/services/page-service';
import { SocialLinkService } from '../../../core/services/social-link-service';
import { IPage } from '../../../core/models/page.model';
import { ISocialLink } from '../../../core/models/social-link.model';

@Component({
  imports: [RouterLink],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer implements OnInit{
  private _pageService = inject(PageService);
  private _socialLinkService = inject(SocialLinkService);
  private _cdr = inject(ChangeDetectorRef);
  pages!:IPage[];
  socialLinks!:ISocialLink[];

  ngOnInit(): void {
    this._pageService.getAllPages().subscribe({
      next:(res)=>{
        this.pages = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })

    this._socialLinkService.getAllLinks().subscribe({
      next:(res)=>{
        this.socialLinks = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
}
