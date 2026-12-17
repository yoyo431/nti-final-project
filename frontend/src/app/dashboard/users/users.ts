import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user-service';
import { IUser } from '../../core/models/user.model';
import { ActivatedRoute } from '@angular/router';
@Component({
  imports: [],
  selector: 'app-users',
  styleUrl: './users.css',
  templateUrl: './users.html',
})
export class Users implements OnInit{
  private _userService = inject(UserService);
  private _activeRoute= inject(ActivatedRoute);
  private _cdr = inject(ChangeDetectorRef);
  usersList!:IUser[];
  ngOnInit(): void {
  const usersRes = this._activeRoute.snapshot.data['users'];
  if(usersRes && usersRes.data){
    this.usersList = usersRes.data;
  }else{
    this.usersList = [];
  }
  console.log(this.usersList);
  }
  changeRole(id:string, role:string){
    this._userService.changeRole(id, role).subscribe({
      next:(res)=> alert(res.message),
      error:(err)=> console.log(err)
    })
  }
  deleteUser(id:string){
    if(confirm('are you sure?')){
      this._userService.deleteUser(id).subscribe({
        next:(res)=>{
          this.usersList = this.usersList.filter(u=> u._id != id);
          this._cdr.detectChanges();
        },
        error:(err)=> console.log(err)
      })
    }
  }
}
