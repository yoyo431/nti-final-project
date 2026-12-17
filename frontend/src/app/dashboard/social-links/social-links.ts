import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { SocialLinkService } from '../../core/services/social-link-service';
import { ISocialLink } from '../../core/models/social-link.model';
@Component({
  imports: [FormsModule],
  selector: 'app-social-links',
  styleUrl: './social-links.css',
  templateUrl: './social-links.html',
})
export class SocialLinks implements OnInit{
  private _socialLinkService = inject(SocialLinkService);
  private _cdr = inject(ChangeDetectorRef);
  links!:ISocialLink[];
  editId = '';
  ngOnInit(): void {
    this.getLinks();
  }
  getLinks(){
    this._socialLinkService.getAllLinks().subscribe({
      next:(res)=>{
        this.links = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
  onSubmit(linkForm:NgForm){
    if(this.editId){
      this._socialLinkService.updateLink(this.editId, linkForm.value).subscribe({
        next:(res)=>{
          this.cancelEdit(linkForm);
          this.getLinks();
        },
        error:(err)=> console.log(err)
      })
    }else{
      this._socialLinkService.addLink(linkForm.value).subscribe({
        next:(res)=>{
          this.cancelEdit(linkForm);
          this.getLinks();
        },
        error:(err)=> console.log(err)
      })
    }
  }
  startEdit(link:ISocialLink, linkForm:NgForm){
    this.editId = link._id;
    linkForm.setValue({name:link.name, url:link.url});
  }
  cancelEdit(linkForm:NgForm){
    this.editId = '';
    linkForm.resetForm();
  }
  deleteLink(id:string){
    if(confirm('are you sure?')){
      this._socialLinkService.deleteLink(id).subscribe({
        next:(res)=> this.getLinks(),
        error:(err)=> console.log(err)
      })
    }
  }
}
