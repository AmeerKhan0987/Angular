import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MarkAttendanceComponent } from './mark-attendance/mark-attendance.component';
import { EnterMarksComponent } from './enter-marks/enter-marks.component';
import { SharedModule } from 'src/app/shared/shared.module';
const routes: Routes = [
{ path: '', component: DashboardComponent },
{ path: 'attendance', component: MarkAttendanceComponent },
{ path: 'marks', component: EnterMarksComponent }
];
@NgModule({
declarations: [DashboardComponent, MarkAttendanceComponent, EnterMarksComponent],
imports: [SharedModule, RouterModule.forChild(routes)]
})
export class TeacherModule {}