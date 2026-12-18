import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ReportService } from '../../core/services/report-service';
import { ISalesReport } from '../../core/models/report.model';
@Component({
  imports: [FormsModule],
  selector: 'app-reports',
  styleUrl: './reports.css',
  templateUrl: './reports.html',
})
export class Reports {
  private _reportService = inject(ReportService);
  private _cdr = inject(ChangeDetectorRef);
  report!:ISalesReport;
  onSubmit(reportForm:NgForm){
    this._reportService.getSalesReport(reportForm.value.from, reportForm.value.to).subscribe({
      next:(res)=>{
        this.report = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
}
