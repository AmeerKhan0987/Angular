import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { User } from '../models/user';
import { MockDataService } from './mock-data.service';
@Injectable({ providedIn: 'root' })
export class AuthService {
private user$ = new BehaviorSubject<User | null>(null);
constructor(private mock: MockDataService) {}
login(email: string, password: string): Observable<User>
logout() { this.user
.next(null); localStorage.removeItem('ERP_USER'); }
  user() { return this.user
 
.asObservable(); }
get currentUser() { return this.user$.value; }
}