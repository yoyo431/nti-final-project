import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MessageService } from '../../core/services/message-service';
import { SettingService } from '../../core/services/setting-service';
import { ISetting } from '../../core/models/setting.model';

@Component({
  imports: [FormsModule],
  selector: 'app-contact-us',
  styleUrl: './contact-us.css',
  templateUrl: './contact-us.html',
})
export class ContactUs implements OnInit{
  private _messageService = inject(MessageService);
  private _settingService = inject(SettingService);
  private _cdr = inject(ChangeDetectorRef);
  sent = false;
  setting!:ISetting;

  ngOnInit(): void {
    this._settingService.getSetting().subscribe({
      next:(res)=>{
        this.setting = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }

  onSubmit(contactForm:NgForm){
    this._messageService.sendMessage(contactForm.value).subscribe({
      next:(res)=>{
        this.sent = true;
        contactForm.resetForm();
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
}
