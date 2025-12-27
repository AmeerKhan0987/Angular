import { Component } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { MockDataService } from 'src/app/core/services/mock-data.service';
import { Student } from 'src/app/core/models/student';
import { Observable, of } from 'rxjs';
import { Announcement } from 'src/app/core/models/announcement';
@Component({
selector: 'app-dashboard',
})
export class DashboardComponent {
student: Student;
announcements$: Observable<Announcement[]> = of(this.mock.announcements().slice(0, 3));
constructor(private auth: AuthService, private mock: MockDataService) {
const user = this.auth.currentUser!;
this.student = this.mock.students().find(s => s.email === user.email)!;
}
}