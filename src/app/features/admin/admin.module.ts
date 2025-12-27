import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { StudentListComponent } from './student-list/student-list.component';
import { TeacherListComponent } from './teacher-list/teacher-list.component';
import { ClassListComponent } from './class-list/class-list.component';
import { SharedModule } from 'src/app/shared/shared.module';
const routes: Routes = [
{ path: '', component: DashboardComponent },
{ path: 'students', component: StudentListComponent },
{ path: 'teachers', component: TeacherListComponent },
{ path: 'classes', component: ClassListComponent }
];
@NgModule({
declarations: [DashboardComponent, StudentListComponent, TeacherListComponent, ClassListComponent],
imports: [SharedModule, RouterModule.forChild(routes)]
})
export class AdminModule {}
