import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from 'src/app/core/services/auth.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({
selector: 'app-login',
templateUrl: './login.component.html',
styleUrls: ['./login.component.scss']
})
export class LoginComponent {
form = this.fb.group({
email: ['', [Validators.required, Validators.email]],
password: ['', Validators.required],
role: ['student', Validators.required]
});
hide = true;
constructor(private fb: FormBuilder, private auth: AuthService,
private router: Router, private snack: MatSnackBar) {}
onSubmit() {
const { email, password } = this.form.value;
this.auth.login(email!, password!).subscribe({
next: user => {
const route = user.role === 'admin' ? '/admin' : user.role === 'teacher' ? '/teacher' : '/student';
this.router.navigate([route]);
},
error: () => this.snack.open('Invalid credentials', 'OK')
});
}
}