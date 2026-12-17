import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MessageService } from '../../core/services/message-service';

@Component({
  imports: [FormsModule],
  selector: 'app-contact-us',
  styleUrl: './contact-us.css',
  templateUrl: './contact-us.html',
})
export class ContactUs {
  private _messageService = inject(MessageService);
  private _cdr = inject(ChangeDetectorRef);
  sent = false;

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
