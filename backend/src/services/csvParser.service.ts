import { parse } from 'csv-parse';
import fs from 'fs';

export const parseCSV = (filePath: string): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    const results: any[] = [];
    fs.createReadStream(filePath)
      .pipe(
        parse({
          columns: true, // Use headers as keys
          skip_empty_lines: true,
          trim: true,
        })
      )
      .on('data', (data) => results.push(data))
      .on('error', (err) => reject(err))
      .on('end', () => resolve(results));
  });
};
