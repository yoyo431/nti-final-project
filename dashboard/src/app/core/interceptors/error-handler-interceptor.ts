import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth-service';
import { Router } from '@angular/router';
export const errorHandlerInterceptor: HttpInterceptorFn = (req, next) => {
  const _authService = inject(AuthService);
  const _router = inject(Router);
  return next(req).pipe(catchError((error)=>{
    if(error.status === 400){
      alert(error.error.message);
    }else if(error.status === 401){
      _authService.logout();
      _router.navigate(['/login']);
    }else if(error.status === 403){
      _router.navigate(['/unauthorized']);
    }
    else if(error.status === 404){
      _router.navigate(['/notfound']);
    }else{
      alert('something went wrong, please try again');
    }
    return throwError(()=> error)
  }));
};
