import { Component } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { MockDataService } from 'src/app/core/services/mock-data.service';
import { Student } from 'src/app/core/models/student';
import { Mark } from 'src/app/core/models/mark';
import { Observable, of } from 'rxjs';
@Component({
selector: 'app-results',
})
export class ResultsComponent {
student: Student;
marks
: Observable<{ exam: string; subject: string; score: number }[]>;
  constructor(private auth: AuthService, private mock: MockDataService) {
    const user = this.auth.currentUser!;
    this.student = this.mock.students().find(s => s.email === user.email)!;
    this.marks
 
 = of(
this.mock.marks()
.filter(m => m.classId === this.student.classId)
.map(m => ({
exam: m.exam,
subject: m.subject,
score: m.scores.find(s => s.studentId === this.student.id)?.marks || 0
}))
);
}
}