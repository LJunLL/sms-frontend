import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ImportPreview, ImportResult } from '../interfaces/student-import.interface';
import { environment } from '../../../environments/environment';
import { StudentRequest } from '../interfaces/student.interface';

@Injectable({ providedIn: 'root' })
export class StudentImportService {
  private http = inject(HttpClient);

  preview(file: File, enrollmentDate: string) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('enrollmentDate', enrollmentDate);

    return this.http.post<ImportPreview>(`${environment.apiUrl}/students/import/preview`, formData);
  }

  confirm(students: StudentRequest[]) {
    return this.http.post<ImportResult>(`${environment.apiUrl}/students/import/confirm`, students);
  }
}
