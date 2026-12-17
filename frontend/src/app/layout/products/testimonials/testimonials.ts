import { ChangeDetectorRef, Component, inject, Input, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TestimonialService } from '../../../core/services/testimonial-service';
import { AuthService } from '../../../core/services/auth-service';
import { ITestimonial } from '../../../core/models/testimonial.model';

@Component({
  imports: [FormsModule,RouterLink],
  selector: 'app-testimonials',
  styleUrl: './testimonials.css',
  templateUrl: './testimonials.html',
})
export class Testimonials implements OnInit{
  @Input() productId!:string;
  private _testimonialService = inject(TestimonialService);
  private _authService = inject(AuthService);
  private _cdr = inject(ChangeDetectorRef);
  testimonials!:ITestimonial[];
  isLogedIn = false;
  sent = false;

  ngOnInit(): void {
    this.isLogedIn = this._authService.checkIfLogedInWithRole('user');
    this._testimonialService.getAccepted(this.productId).subscribe({
      next:(res)=>{
        this.testimonials = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }

  stars(rank:number){
    return '★'.repeat(rank) + '☆'.repeat(5 - rank);
  }

  onSubmit(reviewForm:NgForm){
    const data = {
      rank: Number(reviewForm.value.rank),
      message: reviewForm.value.message,
      product: this.productId
    }
    this._testimonialService.addTestimonial(data).subscribe({
      next:(res)=>{
        this.sent = true;
        reviewForm.resetForm({rank:'5'});
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
}
