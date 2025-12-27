export interface Teacher {
id: number;
name: string;
email: string;
subjects: string[];
classTeacherFor?: number;
}