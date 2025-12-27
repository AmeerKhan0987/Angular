import { Component } from '@angular/core';
import { AuthService } from './core/services/auth.service';
import { Router } from '@angular/router';
@Component({
selector: 'app-root',
})
export class AppComponent {
title = 'School ERP';
constructor(public auth: AuthService, private router: Router) {}
logout() { this.auth.logout(); this.router.navigate(['/login']); }
}
