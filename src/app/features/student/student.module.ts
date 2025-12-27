import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AttendanceComponent } from './attendance/attendance.component';
import { ResultsComponent } from './results/results.component';
import { SharedModule } from 'src/app/shared/shared.module';
const routes: Routes = [
{ path: '', component: DashboardComponent },
{ path: 'attendance', component: AttendanceComponent },
{ path: 'results', component: ResultsComponent }
];
@NgModule({
declarations: [DashboardComponent, AttendanceComponent, ResultsComponent],
imports: [SharedModule, RouterModule.forChild(routes)]
})
export class StudentModule {}