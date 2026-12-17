import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FaqService } from '../../core/services/faq-service';
import { IFaq } from '../../core/models/faq.model';

@Component({
  imports: [],
  selector: 'app-faq',
  styleUrl: './faq.css',
  templateUrl: './faq.html',
})
export class Faq implements OnInit{
  private _faqService = inject(FaqService);
  private _cdr = inject(ChangeDetectorRef);
  faqs!:IFaq[];
  openedIndex = -1;

  ngOnInit(): void {
    this._faqService.getAllFaqs().subscribe({
      next:(res)=>{
        this.faqs = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }

  toggle(index:number){
    if(this.openedIndex == index){
      this.openedIndex = -1;
    }else{
      this.openedIndex = index;
    }
  }
}
