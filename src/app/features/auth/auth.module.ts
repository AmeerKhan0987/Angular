import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SharedModule } from 'src/app/shared/shared.module';
const routes: Routes = [{ path: '', component: LoginComponent }];
@NgModule({
declarations: [LoginComponent],
imports: [SharedModule, RouterModule.forChild(routes)]
})
export class AuthModule {}