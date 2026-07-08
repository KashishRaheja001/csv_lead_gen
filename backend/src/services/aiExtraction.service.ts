import { GoogleGenAI } from '@google/genai';
import { CrmRecord } from '../types';

export const extractRecords = async (records: any[]): Promise<CrmRecord[]> => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    throw new Error('Missing Gemini API Key');
  }

  // Initialize the client. Since @google/genai might have different named exports depending on the exact version,
  // we'll use a dynamic approach or fallback to the known interface.
  const ai = new GoogleGenAI({ apiKey });

  // To prevent prompt size limits, process in batches.
  // For this assignment, we might just do a single batch or split.
  const BATCH_SIZE = 50; 
  let allExtracted: CrmRecord[] = [];

  for (let i = 0; i < records.length; i += BATCH_SIZE) {
    const batch = records.slice(i, i + BATCH_SIZE);
    
    const prompt = `
You are an intelligent data extraction assistant.
I am providing a batch of records parsed from a CSV file. The columns can have various names, layouts, and structures.
Your task is to accurately map and extract the information from these records into a specific CRM format.

**Rules:**
1. **Allowed CRM Status Values:** Use ONLY one of the following: 'GOOD_LEAD_FOLLOW_UP', 'DID_NOT_CONNECT', 'BAD_LEAD', 'SALE_DONE'. If nothing matches, leave it blank.
2. **Allowed Data Source Values:** Use ONLY one of the following: 'leads_on_demand', 'meridian_tower', 'eden_park', 'varah_swamy', 'sarjapur_plots'. If none match confidently, leave it blank.
3. **Date Format:** 'created_at' must be a string convertible using JavaScript: new Date(created_at). e.g., 'YYYY-MM-DD HH:mm:ss' or ISO string.
4. **CRM Notes ('crm_note'):** Use this field for Remarks, Follow-up notes, Additional comments, Extra phone numbers, Extra email addresses, or any useful info that doesn't fit another field.
5. **Multiple Emails/Phones:** If multiple emails exist, use the first one for 'email' and append the remaining to 'crm_note'. If multiple mobiles exist, use the first for 'mobile_without_country_code' and append the rest to 'crm_note'.
6. **Skip Invalid Records:** If a record contains NEITHER an email NOR a mobile number, DO NOT include it in the output. Skip it entirely.

The final output MUST be a valid JSON array containing only the valid extracted CRM records.
Each record should conform to this TypeScript interface:
interface CrmRecord {
  created_at?: string;
  name?: string;
  email?: string;
  country_code?: string;
  mobile_without_country_code?: string;
  company?: string;
  city?: string;
  state?: string;
  country?: string;
  lead_owner?: string;
  crm_status?: 'GOOD_LEAD_FOLLOW_UP' | 'DID_NOT_CONNECT' | 'BAD_LEAD' | 'SALE_DONE' | '';
  crm_note?: string;
  data_source?: 'leads_on_demand' | 'meridian_tower' | 'eden_park' | 'varah_swamy' | 'sarjapur_plots' | '';
  possession_time?: string;
  description?: string;
}

Input Batch (JSON array):
${JSON.stringify(batch)}

Return ONLY the raw JSON array. Do not include markdown formatting like \`\`\`json.
`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        }
      });
      
      const responseText = response.text || '[]';
      // Clean up markdown just in case the model returns it despite instructions
      const cleaned = responseText.replace(/^\\s*\\\`\\\`\\\`json/i, '').replace(/\\\`\\\`\\\`\\s*$/, '').trim();
      
      const parsedBatch: CrmRecord[] = JSON.parse(cleaned);
      allExtracted.push(...parsedBatch);
    } catch (error) {
      console.error('Error during AI extraction for batch:', error);
      throw error;
    }
  }

  return allExtracted;
};
