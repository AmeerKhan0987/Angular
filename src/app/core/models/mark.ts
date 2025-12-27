export interface Mark {
exam: string;
classId: number;
subject: string;
teacherId: number;
scores: { studentId: number; marks: number }[];
}
