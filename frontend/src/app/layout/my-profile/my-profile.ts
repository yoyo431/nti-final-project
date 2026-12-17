import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { UserService } from '../../core/services/user-service';
import { IUser } from '../../core/models/user.model';

@Component({
  imports: [FormsModule],
  selector: 'app-my-profile',
  styleUrl: './my-profile.css',
  templateUrl: './my-profile.html',
})
export class MyProfile implements OnInit{
  private _userService = inject(UserService);
  private _cdr = inject(ChangeDetectorRef);
  user!:IUser;
  saved = false;

  ngOnInit(): void {
    this._userService.getMyProfile().subscribe({
      next:(res)=>{
        this.user = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }

  updateProfile(profileForm:NgForm){
    this._userService.updateMyProfile(profileForm.value).subscribe({
      next:(res)=>{
        this.user = res.data;
        this.saved = true;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }

  addAddress(addressForm:NgForm){
    this._userService.addAddress(addressForm.value).subscribe({
      next:(res)=>{
        this.user.addresses = res.data;
        addressForm.resetForm();
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }

  setDefault(addressId:string){
    this._userService.setDefaultAddress(addressId).subscribe({
      next:(res)=>{
        this.user.addresses = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }

  deleteAddress(addressId:string){
    this._userService.deleteAddress(addressId).subscribe({
      next:(res)=>{
        this.user.addresses = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
}
