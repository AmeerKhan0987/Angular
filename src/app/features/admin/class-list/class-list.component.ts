import { Component } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ClassModel } from 'src/app/core/models/class';
import { MockDataService } from 'src/app/core/services/mock-data.service';
@Component({
selector: 'app-class-list',
template: './class-list.component.html',
styles: './class-list.component.scss'
})
export class ClassListComponent {
classes$: Observable<ClassModel[]> = of(this.mock.classes());
displayedColumns = ['id', 'name', 'strength'];
constructor(private mock: MockDataService) {}
}