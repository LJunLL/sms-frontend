import { Component, signal, computed, inject } from '@angular/core';
import { formatDate } from '@angular/common';
import {
  ImportPreview,
  ImportResult,
  ImportRowStatus,
} from '../../interfaces/student-import.interface';
import { StudentImportService } from '../../services/student-import.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-student-import-page',
  imports: [RouterLink],
  templateUrl: './student-import-page.html',
})
export default class StudentImportPage {
  private importService = inject(StudentImportService);
  selectedFile = signal<File | null>(null);
  enrollmentDate = signal<string>(formatDate(new Date(), 'yyyy-MM-dd', 'en'));
  preview = signal<ImportPreview | null>(null);
  result = signal<ImportResult | null>(null);

  isLoadingPreview = signal(false);
  isSaving = signal(false);
  errorMessage = signal<string | null>(null);

  validStudents = computed(
    () =>
      this.preview()
        ?.rows.filter((r) => r.status === 'VALID')
        .map((r) => r.data) ?? [],
  );

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;

    this.selectedFile.set(file);
    this.preview.set(null);
    this.result.set(null);
    this.errorMessage.set(null);
  }
  loadPreview() {
    const file = this.selectedFile();

    if (file === null) {
      return;
    }

    this.isLoadingPreview.set(true);
    this.errorMessage.set(null);
    this.result.set(null);

    this.importService.preview(file, this.enrollmentDate()).subscribe({
      next: (response) => {
        this.preview.set(response);
        this.isLoadingPreview.set(false);
      },
      error: (err) => {
        this.isLoadingPreview.set(false);
        this.errorMessage.set(err.error?.message ?? 'Could not process the file');
      },
    });
  }
  confirmImport() {
    this.isSaving.set(true);
    this.errorMessage.set(null);

    this.importService.confirm(this.validStudents()).subscribe({
      next: (response) => {
        this.result.set(response);
        this.preview.set(null);
        this.isSaving.set(false);
      },
      error: (err) => {
        this.isSaving.set(false);
        this.errorMessage.set(err.error?.message ?? 'Could not import the students');
      },
    });
  }

  statusBadgeClass(status: ImportRowStatus): string {
    switch (status) {
      case 'VALID':
        return 'badge-success';
      case 'INVALID':
        return 'badge-error';
      case 'DUPLICATE':
        return 'badge-warning';
    }
  }
}
