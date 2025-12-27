import { Component } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Student } from 'src/app/core/models/student';
import { MockDataService } from 'src/app/core/services/mock-data.service';
@Component({
selector: 'app-student-list',
templateUrl: './student-list.component.html',
styles: ['./student-list.component.scss']
})
export class StudentListComponent {
students$: Observable<Student[]> = of(this.mock.students());
displayedColumns = ['id', 'name', 'email', 'class'];
constructor(private mock: MockDataService) {}
}