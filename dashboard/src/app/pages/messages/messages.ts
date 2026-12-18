import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { MessageService } from '../../core/services/message-service';
import { IMessage } from '../../core/models/message.model';
@Component({
  imports: [],
  selector: 'app-messages',
  styleUrl: './messages.css',
  templateUrl: './messages.html',
})
export class Messages implements OnInit{
  private _messageService = inject(MessageService);
  private _cdr = inject(ChangeDetectorRef);
  messages!:IMessage[];
  statusList = ['Pending', 'Replied', 'Rejected'];
  openedId = '';
  ngOnInit(): void {
    this.getMessages();
  }
  getMessages(){
    this._messageService.getAllMessages().subscribe({
      next:(res)=>{
        this.messages = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
  openMessage(id:string){
    this._messageService.openMessage(id).subscribe({
      next:(res)=>{
        this.openedId = id;
        const message = this.messages.find(m=> m._id == id);
        if(message){
          message.isSeen = true;
        }
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
  changeStatus(id:string, status:string){
    this._messageService.changeStatus(id, status).subscribe({
      next:(res)=> this.getMessages(),
      error:(err)=> console.log(err)
    })
  }
  deleteMessage(id:string){
    if(confirm('are you sure?')){
      this._messageService.deleteMessage(id).subscribe({
        next:(res)=> this.getMessages(),
        error:(err)=> console.log(err)
      })
    }
  }
}
