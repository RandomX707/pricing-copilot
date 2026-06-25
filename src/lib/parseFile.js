import * as XLSX from 'xlsx';

const MAX_ROWS = 100;

function truncateRows(text) {
  return text
    .replace(/\u0000/g, '')
    .split(/\r?\n/)
    .slice(0, MAX_ROWS)
    .join('\n')
    .trim();
}

export async function parseFile(file) {
  const name = file.name.toLowerCase();

  if (name.endsWith('.xlsx')) {
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: 'array' });
    const firstSheetName = workbook.SheetNames[0];

    if (!firstSheetName) {
      throw new Error('Workbook has no sheets');
    }

    const sheet = workbook.Sheets[firstSheetName];
    const csv = XLSX.utils.sheet_to_csv(sheet, { blankrows: false });
    return truncateRows(csv);
  }

  if (name.endsWith('.csv')) {
    const text = await file.text();
    return truncateRows(text);
  }

  throw new Error('Unsupported file type');
}
