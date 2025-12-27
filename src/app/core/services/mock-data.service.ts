import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { StorageService } from './storage.service';
import { Student } from '../models/student';
import { Teacher } from '../models/teacher';
import { ClassModel } from '../models/class';
import { Announcement } from '../models/announcement';
import { Mark } from '../models/mark';
import { Attendance } from '../models/attendance';
@Injectable({ providedIn: 'root' })
export class MockDataService {
constructor(private http: HttpClient, private store: StorageService) {
this.seed();
}
private seed() {
if (localStorage.getItem('ERP_SEEDED')) return;
const files = ['students', 'teachers', 'classes', 'announcements', 'timetable', 'marks'];
files.forEach(f =>
this.http.get<any>
students() { return this.store.get<Student><Teacher><ClassModel><Announcement><Mark>
attendance(date: string, classId: number) {
return this.store.get<Attendance><Attendance>