import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ICanDeactivate } from '../../core/models/canDeactivate.model';
import { AuthService } from '../../core/services/auth-service';
import { ISignupData } from '../../core/models/auth.model';

@Component({
  imports: [ReactiveFormsModule,RouterLink],
  selector: 'app-signup',
  styleUrl: './signup.css',
  templateUrl: './signup.html',
})
export class Signup implements ICanDeactivate {
  private _authService = inject(AuthService);
  private _router = inject(Router);

  signupForm = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', Validators.required),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  })
  canDeactivate (){
    if(this.signupForm.dirty){
      return confirm('are you sure you want leave without saving?')
    }
    return true;
  };

  onSubmit(){
    this._authService.signup(this.signupForm.value as ISignupData).subscribe({
      next:(res)=>{
        alert('account created, please login');
        this.signupForm.reset();
        this._router.navigate(['/login']);
      },
      error:(err)=> console.log(err)
    })
  }
}
