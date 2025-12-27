import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { MockDataService } from 'src/app/core/services/mock-data.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Student } from 'src/app/core/models/student';
import { Attendance } from 'src/app/core/models/attendance';
@Component({
selector: 'app-mark-attendance',
templateUrl: './mark-attendance.component.html',
styleUrls: ['./mark-attendance.component.scss']
})
export class MarkAttendanceComponent implements OnInit {
form!: FormGroup;
students: Student[] = [];
classId = 1;
date = new Date().toISOString().slice(0, 10);
constructor(private fb: FormBuilder, private mock: MockDataService, private snack: MatSnackBar) {}
ngOnInit() {
this.students = this.mock.students().filter(s => s.classId === this.classId);
const arr = this.students.map(s => this.fb.group({
studentId: s.id,
name: s.name,
status: ['P', Validators.required]
}));
this.form = this.fb.group({ records: this.fb.array(arr) });
}
get records(): FormArray { return this.form.get('records') as FormArray; }
onSubmit() {
const att: Attendance = {
date: this.date,
classId: this.classId,
records: this.records.value
};
this.mock.saveAttendance(att);
this.snack.open('Attendance saved locally', 'OK');
}
}