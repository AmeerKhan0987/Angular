export interface Attendance {
date: string;
classId: number;
records: { studentId: number; status: 'P' | 'A' | 'L' }[];
}