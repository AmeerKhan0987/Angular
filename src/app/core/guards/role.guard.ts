import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
constructor(private auth: AuthService, private router: Router) {}
canActivate(route: ActivatedRouteSnapshot): boolean {
const allowed = route.data['roles'] as string[];
const user = this.auth.currentUser;
if (!user || !allowed.includes(user.role)) {
this.router.navigate(['/login']);
return false;
}
return true;
}
}