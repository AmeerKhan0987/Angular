import { Component } from '@angular/core';
import { AuthService } from 'src/app/core/services/auth.service';
import { MockDataService } from 'src/app/core/services/mock-data.service';
import { Teacher } from 'src/app/core/models/teacher';
import { ClassModel } from 'src/app/core/models/class';
@Component({
selector: 'app-dashboard',
})
export class DashboardComponent {
teacher: Teacher;
classTeacher: ClassModel | undefined;
constructor(private auth: AuthService, private mock: MockDataService) {
const user = this.auth.currentUser!;
this.teacher = this.mock.teachers().find(t => t.email === user.email)!;
this.classTeacher = this.mock.classes().find(c => c.teacherId === this.teacher.id);
}
}