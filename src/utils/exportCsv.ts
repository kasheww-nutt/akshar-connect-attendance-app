export interface CsvExportRow {
  date: string;
  className: string;
  learningCenter?: string;
  studentName: string;
  rollNumber: string;
  gender: string;
  status: string;
  markedBy: string;
  lastUpdated: string;
  notes?: string;
}

export function escapeCsvCell(value: unknown): string {
  if (value === null || value === undefined) return '""';
  let text = String(value);
  // Spreadsheet applications may treat formulas preceded by whitespace as executable.
  if (/^[\t\r]/.test(text) || /^[\t\r\n ]*[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export function exportAttendanceToCsv(filename: string, rows: CsvExportRow[]): void {
  const headers = [
    'Date',
    'Class Name',
    'Learning Center',
    'Student Name',
    'Roll Number',
    'Gender',
    'Status',
    'Marked By',
    'Last Updated',
    'Notes'
  ];


  const csvRows = [
    headers.join(','),
    ...rows.map(row => [
      escapeCsvCell(row.date),
      escapeCsvCell(row.className),
      escapeCsvCell(row.learningCenter),
      escapeCsvCell(row.studentName),
      escapeCsvCell(row.rollNumber),
      escapeCsvCell(row.gender),
      escapeCsvCell(row.status.toUpperCase()),
      escapeCsvCell(row.markedBy),
      escapeCsvCell(row.lastUpdated),
      escapeCsvCell(row.notes || '')
    ].join(','))
  ];

  const csvString = csvRows.join('\r\n');
  
  // Use UTF-8 BOM so Excel displays regional characters (Marathi/Hindi/English) properly
  const blob = new Blob(['\uFEFF' + csvString], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
