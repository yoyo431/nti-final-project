import { inject, Service } from '@angular/core';
import { ActivatedRouteSnapshot, MaybeAsync, RedirectCommand, Resolve, RouterStateSnapshot } from '@angular/router';
import { IUser } from '../models/user.model';
import { UserService } from '../services/user-service';
import { IRes } from '../models/response.model';
import { catchError, of } from 'rxjs';
@Service()
export class UserResolver implements Resolve<IRes<IUser[]> | null>{
    private _userService = inject(UserService);
    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): MaybeAsync<IRes<IUser[]>  | RedirectCommand | null> {
        return this._userService.getAllUsers().pipe(catchError(err=>{
        return  of(null);
        }))
    }
}
