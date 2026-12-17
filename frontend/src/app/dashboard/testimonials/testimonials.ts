import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { TestimonialService } from '../../core/services/testimonial-service';
import { ITestimonial } from '../../core/models/testimonial.model';
@Component({
  imports: [],
  selector: 'app-testimonials',
  styleUrl: './testimonials.css',
  templateUrl: './testimonials.html',
})
export class Testimonials implements OnInit{
  private _testimonialService = inject(TestimonialService);
  private _cdr = inject(ChangeDetectorRef);
  testimonials!:ITestimonial[];
  private currentFilter = 'Pending';
  ngOnInit(): void {
    this.getTestimonials('Pending');
  }
  getTestimonials(status:string){
    this.currentFilter = status;
    this._testimonialService.getAllTestimonials(status).subscribe({
      next:(res)=>{
        this.testimonials = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
  changeStatus(id:string, status:string){
    this._testimonialService.changeStatus(id, status).subscribe({
      next:(res)=> this.getTestimonials(this.currentFilter),
      error:(err)=> console.log(err)
    })
  }
  deleteTestimonial(id:string){
    if(confirm('are you sure?')){
      this._testimonialService.deleteTestimonial(id).subscribe({
        next:(res)=> this.getTestimonials(this.currentFilter),
        error:(err)=> console.log(err)
      })
    }
  }
}
