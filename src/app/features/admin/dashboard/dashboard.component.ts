import { Component } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Student } from 'src/app/core/models/student';
import { Teacher } from 'src/app/core/models/teacher';
import { ClassModel } from 'src/app/core/models/class';
import { Announcement } from 'src/app/core/models/announcement';
import { MockDataService } from 'src/app/core/services/mock-data.service';
@Component({
selector: 'app-dashboard',
templateUrl: './dashboard.component.html',
styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
students
:Observable<Student[]>=of(this.mock.students());teachers
 
: Observable<Teacher[]> = of(this.mock.teachers());
classes
:Observable<ClassModel[]>=of(this.mock.classes());announcements
 
: Observable<Announcement[]> = of(this.mock.announcements().slice(0, 3));
constructor(private mock: MockDataService) {}
}