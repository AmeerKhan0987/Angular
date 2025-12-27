import { Component } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { MockDataService } from 'src/app/core/services/mock-data.service';
import { Student } from 'src/app/core/models/student';
import { Attendance } from 'src/app/core/models/attendance';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
@Component({
selector: 'app-attendance',
})
export class AttendanceComponent {
student: Student;
att
: Observable<{ date: string; status: string }[]>;
  displayedColumns = ['date', 'status'];
  constructor(private auth: AuthService, private mock: MockDataService) {
    const user = this.auth.currentUser!;
    this.student = this.mock.students().find(s => s.email === user.email)!;
    const all = this.mock['store'].get<Attendance>('attendance');
    this.att
 
 = of(
all
.filter(a => a.classId === this.student.classId)
.flatMap(a => a.records.filter(r => r.studentId === this.student.id).map(r => ({ date: a.date, status: r.status })))
);
}
}