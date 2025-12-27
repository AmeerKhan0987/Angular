import { Component } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Teacher } from 'src/app/core/models/teacher';
import { MockDataService } from 'src/app/core/services/mock-data.service';
@Component({
selector: 'app-teacher-list',
template: './teacher-list.component.html',
styles: './teacher-list.component.scss'
})
export class TeacherListComponent {
teachers$: Observable<Teacher[]> = of(this.mock.teachers());
displayedColumns = ['id', 'name', 'email', 'subjects'];
constructor(private mock: MockDataService) {}
}