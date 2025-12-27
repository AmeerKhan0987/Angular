import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RoleGuard } from './core/guards/role.guard';
const routes: Routes = [
{ path: '', redirectTo: 'login', pathMatch: 'full' },
{ path: 'login', loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule) },
{ path: 'admin', canActivate: [RoleGuard], data: { roles: ['admin'] }, loadChildren: () => import('./features/admin/admin.module').then(m => m.AdminModule) },
{ path: 'teacher', canActivate: [RoleGuard], data: { roles: ['teacher'] }, loadChildren: () => import('./features/teacher/teacher.module').then(m => m.TeacherModule) },
{ path: 'student', canActivate: [RoleGuard], data: { roles: ['student'] }, loadChildren: () => import('./features/student/student.module').then(m => m.StudentModule) }
];
@NgModule({
imports: [RouterModule.forRoot(routes)],
exports: [RouterModule]
})
export class AppRoutingModule {}
