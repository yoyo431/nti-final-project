import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';
import { CartService } from '../../core/services/cart-service';

@Component({
  imports: [FormsModule,RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
private _authService = inject(AuthService);
private _cartService = inject(CartService);

  onSubmit(loginForm:NgForm){
    console.log(loginForm.value);
    this._authService.login(loginForm.value).subscribe({
      next:(res)=>{
        if(this._authService.checkIfLogedInWithRole('user') && this._cartService.hasLocalItems()){
          this._cartService.mergeLocalCart().subscribe({
            next:(res)=> this._cartService.deleteLocalCart(),
            error:(err)=> console.log(err)
          })
        }
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
}
