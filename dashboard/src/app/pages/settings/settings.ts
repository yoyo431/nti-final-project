import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { SettingService } from '../../core/services/setting-service';
import { ISetting } from '../../core/models/setting.model';
import { env } from '../../../../environment/env';
@Component({
  imports: [FormsModule],
  selector: 'app-settings',
  styleUrl: './settings.css',
  templateUrl: './settings.html',
})
export class Settings implements OnInit{
  private _settingService = inject(SettingService);
  private _cdr = inject(ChangeDetectorRef);
  setting!:ISetting;
  staticURL = env.staticURL;
  saved = false;
  private img!:File | null;
  ngOnInit(): void {
    this.getSetting();
  }
  getSetting(){
    this._settingService.getSetting().subscribe({
      next:(res)=>{
        this.setting = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
  onFileChange(event:any){
    this.img = event.target.files[0];
  }
  onSubmit(settingForm:NgForm){
    const formData = new FormData();
    formData.append('siteName', settingForm.value.siteName);
    formData.append('heroTitle', settingForm.value.heroTitle);
    formData.append('heroText', settingForm.value.heroText);
    formData.append('heroButton', settingForm.value.heroButton);
    formData.append('footerText', settingForm.value.footerText);
    formData.append('phone', settingForm.value.phone);
    formData.append('email', settingForm.value.email);
    formData.append('address', settingForm.value.address);
    if(this.img){
      formData.append('heroImg', this.img);
    }
    this._settingService.updateSetting(formData).subscribe({
      next:(res)=>{
        this.setting = res.data;
        this.img = null;
        this.saved = true;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
}
