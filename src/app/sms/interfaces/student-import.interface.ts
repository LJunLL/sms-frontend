import { StudentRequest } from './student.interface';

export interface ImportRow {
  rowNumber: number;
  data: StudentRequest;
  errors: string[];
  status: ImportRowStatus;
}

export interface ImportPreview {
  rows: ImportRow[];
  validCount: number;
  invalidCount: number;
  duplicateCount: number;
}

export interface ImportResult {
  createdCount: number;
  failedRows: ImportRow[];
}

export type ImportRowStatus = 'VALID' | 'INVALID' | 'DUPLICATE';
