export interface Student {
id: number;
name: string;
email: string;
classId: number;
section: string;
parentPhone: string;
dob: string;
gender: 'M' | 'F';
address?: string;
}