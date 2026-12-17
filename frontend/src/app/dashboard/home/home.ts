import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardService } from '../../core/services/dashboard-service';
import { IDashboard } from '../../core/models/dashboard.model';
@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit{
  private _dashboardService = inject(DashboardService);
  private _cdr = inject(ChangeDetectorRef);
  dashboard!:IDashboard;
  ngOnInit(): void {
    this._dashboardService.getDashboardData().subscribe({
      next:(res)=>{
        this.dashboard = res.data;
        this._cdr.detectChanges();
      },
      error:(err)=> console.log(err)
    })
  }
}
