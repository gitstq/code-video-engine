/**
 * VideoForge Data Parser Utility
 * Parses CSV and JSON data sources for data-driven videos.
 */

import { ParsedData } from '../core/types';

/**
 * Parse a CSV string into structured data.
 * The first row is treated as headers.
 * @param csvString - Raw CSV string content
 * @param delimiter - Column delimiter (default: comma)
 * @returns Parsed data with headers and rows
 */
export function parseCSV(csvString: string, delimiter: string = ','): ParsedData {
  if (!csvString || csvString.trim() === '') {
    return { headers: [], rows: [], rowCount: 0 };
  }

  // Normalize line endings
  const normalized = csvString.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const lines = normalized.split('\n').filter((line) => line.trim() !== '');

  if (lines.length === 0) {
    return { headers: [], rows: [], rowCount: 0 };
  }

  // Parse headers from the first line
  const headers = parseCSVLine(lines[0], delimiter);

  // Parse data rows
  const rows: Record<string, string | number>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i], delimiter);
    const row: Record<string, string | number> = {};

    headers.forEach((header, index) => {
      const value = values[index] ?? '';
      // Try to convert to number
      const numValue = Number(value);
      row[header] = isNaN(numValue) || value.trim() === '' ? value : numValue;
    });

    rows.push(row);
  }

  return {
    headers,
    rows,
    rowCount: rows.length,
  };
}

/**
 * Parse a single CSV line, handling quoted fields.
 * @param line - CSV line string
 * @param delimiter - Field delimiter
 * @returns Array of field values
 */
function parseCSVLine(line: string, delimiter: string): string[] {
  const fields: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (inQuotes) {
      if (char === '"') {
        // Check for escaped quote
        if (i + 1 < line.length && line[i + 1] === '"') {
          current += '"';
          i++; // Skip next quote
        } else {
          inQuotes = false;
        }
      } else {
        current += char;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
      } else if (char === delimiter) {
        fields.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
  }

  // Don't forget the last field
  fields.push(current.trim());

  return fields;
}

/**
 * Parse a JSON string or object into structured data.
 * Supports both array-of-objects and object-with-data formats.
 * @param jsonData - JSON string or already-parsed object
 * @returns Parsed data with headers and rows
 */
export function parseJSON(jsonData: string | object): ParsedData {
  let data: any;

  if (typeof jsonData === 'string') {
    try {
      data = JSON.parse(jsonData);
    } catch (error) {
      throw new Error(`Failed to parse JSON: ${error instanceof Error ? error.message : String(error)}`);
    }
  } else {
    data = jsonData;
  }

  // Handle array of objects
  if (Array.isArray(data)) {
    if (data.length === 0) {
      return { headers: [], rows: [], rowCount: 0 };
    }

    const headers = Object.keys(data[0]);
    const rows = data.map((item: any) => {
      const row: Record<string, string | number> = {};
      headers.forEach((key) => {
        const value = item[key];
        row[key] = typeof value === 'number' ? value : String(value ?? '');
      });
      return row;
    });

    return { headers, rows, rowCount: rows.length };
  }

  // Handle object with a data array property
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    // Look for common data array properties
    const dataKey = ['data', 'rows', 'items', 'records', 'results'].find(
      (key) => Array.isArray(data[key])
    );

    if (dataKey) {
      return parseJSON(data[dataKey]);
    }

    // Treat the object itself as a single row
    const headers = Object.keys(data);
    const row: Record<string, string | number> = {};
    headers.forEach((key) => {
      const value = data[key];
      row[key] = typeof value === 'number' ? value : String(value ?? '');
    });

    return { headers, rows: [row], rowCount: 1 };
  }

  return { headers: [], rows: [], rowCount: 0 };
}

/**
 * Load and parse a CSV file.
 * @param filePath - Path or URL to the CSV file
 * @param delimiter - Column delimiter
 * @returns Promise that resolves with parsed data
 */
export async function loadCSV(filePath: string, delimiter: string = ','): Promise<ParsedData> {
  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error(`Failed to fetch CSV: ${response.status} ${response.statusText}`);
    }
    const text = await response.text();
    return parseCSV(text, delimiter);
  } catch (error) {
    throw new Error(`Failed to load CSV file: ${error instanceof Error ? error.message : String(error)}`);
  }
}

/**
 * Load and parse a JSON file.
 * @param filePath - Path or URL to the JSON file
 * @returns Promise that resolves with parsed data
 */
export async function loadJSON(filePath: string): Promise<ParsedData> {
  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error(`Failed to fetch JSON: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    return parseJSON(data);
  } catch (error) {
    throw new Error(`Failed to load JSON file: ${error instanceof Error ? error.message : String(error)}`);
  }
}

/**
 * Filter parsed data rows by a condition.
 * @param data - Parsed data
 * @param predicate - Filter function
 * @returns Filtered parsed data
 */
export function filterData(
  data: ParsedData,
  predicate: (row: Record<string, string | number>, index: number) => boolean
): ParsedData {
  const filteredRows = data.rows.filter(predicate);
  return {
    ...data,
    rows: filteredRows,
    rowCount: filteredRows.length,
  };
}

/**
 * Sort parsed data rows by a column.
 * @param data - Parsed data
 * @param column - Column name to sort by
 * @param ascending - Sort direction (default: true)
 * @returns Sorted parsed data
 */
export function sortData(
  data: ParsedData,
  column: string,
  ascending: boolean = true
): ParsedData {
  const sortedRows = [...data.rows].sort((a, b) => {
    const aVal = a[column];
    const bVal = b[column];

    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return ascending ? aVal - bVal : bVal - aVal;
    }

    const aStr = String(aVal);
    const bStr = String(bVal);
    return ascending ? aStr.localeCompare(bStr) : bStr.localeCompare(aStr);
  });

  return {
    ...data,
    rows: sortedRows,
  };
}

/**
 * Get a summary of numeric columns in the data.
 * @param data - Parsed data
 * @returns Object mapping column names to their statistics
 */
export function getDataSummary(
  data: ParsedData
): Record<string, { min: number; max: number; avg: number; sum: number; count: number }> {
  const summary: Record<string, { min: number; max: number; avg: number; sum: number; count: number }> = {};

  for (const header of data.headers) {
    const numericValues = data.rows
      .map((row) => row[header])
      .filter((v): v is number => typeof v === 'number');

    if (numericValues.length > 0) {
      const sum = numericValues.reduce((a, b) => a + b, 0);
      summary[header] = {
        min: Math.min(...numericValues),
        max: Math.max(...numericValues),
        avg: sum / numericValues.length,
        sum,
        count: numericValues.length,
      };
    }
  }

  return summary;
}
