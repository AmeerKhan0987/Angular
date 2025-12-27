import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { MockDataService } from 'src/app/core/services/mock-data.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Student } from 'src/app/core/models/student';
import { Mark } from 'src/app/core/models/mark';
import { AuthService } from 'src/app/core/services/auth.service';
@Component({
selector: 'app-enter-marks',
templateUrl: './enter-marks.component.html',
styleUrls: ['./enter-marks.component.scss']
})
export class EnterMarksComponent {
form: FormGroup;
students: Student[] = [];
classId = 1;
exam = 'UT1';
subject = 'Maths';
constructor(private fb: FormBuilder, private mock: MockDataService, private snack: MatSnackBar, private auth: AuthService) {
this.students = this.mock.students().filter(s => s.classId === this.classId);
const arr = this.students.map(s => this.fb.group({
studentId: s.id,
name: s.name,
marks: [0, [Validators.required, Validators.min(0), Validators.max(100)]]
}));
this.form = this.fb.group({ scores: this.fb.array(arr) });
}
get scores(): FormArray { return this.form.get('scores') as FormArray; }
onSubmit() {
const mark: Mark = {
exam: this.exam,
classId: this.classId,
subject: this.subject,
teacherId: this.auth.currentUser!.id,
scores: this.scores.value
};
const marks = this.mock.marks().filter(m => !(m.exam === this.exam && m.classId === this.classId && m.subject === this.subject));
marks.push(mark);
this.mock['store'].set('marks', marks);
this.snack.open('Marks saved locally', 'OK');
}
}
