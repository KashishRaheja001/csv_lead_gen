import { Request, Response } from 'express';
import { parseCSV } from '../services/csvParser.service';
import { extractRecords } from '../services/aiExtraction.service';
import fs from 'fs';

export const handleUpload = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    const filePath = req.file.path;
    
    // Step 1: Parse CSV locally
    const rawRecords = await parseCSV(filePath);
    
    // Cleanup the uploaded file
    fs.unlink(filePath, (err) => {
      if (err) console.error('Error deleting temp file:', err);
    });

    if (!rawRecords || rawRecords.length === 0) {
      res.status(400).json({ error: 'CSV file is empty or invalid' });
      return;
    }

    // Step 2: Extract Data via AI
    const extractedData = await extractRecords(rawRecords);
    
    // Step 3: Count imported vs skipped
    // Since the AI instruction is to skip invalid records entirely, 
    // the total imported is extractedData.length, skipped is rawRecords.length - extractedData.length
    const total_imported = extractedData.length;
    const total_skipped = rawRecords.length - total_imported;
    
    res.status(200).json({
      successfully_parsed_records: extractedData,
      skipped_records: [], // We could potentially track what was skipped if we matched IDs, but skipped count is fine
      total_imported,
      total_skipped
    });

  } catch (error: any) {
    console.error('Upload Error:', error);
    res.status(500).json({ error: error.message || 'An error occurred during processing' });
  }
};
