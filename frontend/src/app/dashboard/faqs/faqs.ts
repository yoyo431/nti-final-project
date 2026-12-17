import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { FaqService } from '../../core/services/faq-service';
import { IFaq } from '../../core/models/faq.model';
@Component({
  imports: [FormsModule],
  selector: 'app-faqs',
  styleUrl: './faqs.css',
  templateUrl: './faqs.html',
})
export class Faqs implements OnInit{
  private _faqService = inject(FaqService);
  private _cdr = inject(ChangeDetectorRef);
  faqs!:IFaq[];
  editId = '';
  ngOnInit(): void {
    this.getFaqs();
  }
  getFaqs(){
    this._faqService.getAllFaqs().subscribe({
      next:(res)=>{
        this.faqs = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
  onSubmit(faqForm:NgForm){
    if(this.editId){
      this._faqService.updateFaq(this.editId, faqForm.value).subscribe({
        next:(res)=>{
          this.cancelEdit(faqForm);
          this.getFaqs();
        },
        error:(err)=> console.log(err)
      })
    }else{
      this._faqService.addFaq(faqForm.value).subscribe({
        next:(res)=>{
          this.cancelEdit(faqForm);
          this.getFaqs();
        },
        error:(err)=> console.log(err)
      })
    }
  }
  startEdit(faq:IFaq, faqForm:NgForm){
    this.editId = faq._id;
    faqForm.setValue({question:faq.question, answer:faq.answer});
  }
  cancelEdit(faqForm:NgForm){
    this.editId = '';
    faqForm.resetForm();
  }
  deleteFaq(id:string){
    if(confirm('are you sure?')){
      this._faqService.deleteFaq(id).subscribe({
        next:(res)=> this.getFaqs(),
        error:(err)=> console.log(err)
      })
    }
  }
}
