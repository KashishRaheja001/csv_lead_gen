# GrowEasy AI CSV Importer

An intelligent, AI-powered CSV importer built to extract CRM lead data accurately from varying CSV structures and formats into a standardized schema using Google's Gemini LLM.

## Project Structure

This project uses a standard separation of concerns:
- `frontend/`: Next.js App Router application built with React, Tailwind CSS, and `papaparse` for preview parsing.
- `backend/`: Node.js Express application utilizing `multer`, `csv-parse`, and `@google/genai` for structured LLM extraction.

## Prerequisites

- **Node.js**: v18+ (tested with v20+)
- **Gemini API Key**: You must have a Google Gemini API Key.

## Setup Instructions

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure your Environment Variables:
   - Rename `.env.example` to `.env`
   - Open `.env` and replace `your_gemini_api_key_here` with your actual Gemini API Key.
4. Run the backend server (starts on port 5000 by default):
   ```bash
   npm run dev
   ```

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the frontend application (starts on port 3000 by default):
   ```bash
   npm run dev
   ```
4. Access the application at: `http://localhost:3000`

## Features and Bonus Points Implemented

- **Drag & Drop Upload**: The frontend utilizes a seamless drag-and-drop zone using `react-dropzone`.
- **Dark Mode**: Fully supports Tailwind's Dark Mode, providing a clean and humane UI in both themes.
- **Client-Side Preview**: Uses `papaparse` to instantly preview up to 50 rows of data in a responsive table with sticky headers.
- **AI Extraction**: The backend strictly enforces the GrowEasy assignment rules (e.g. data sources, CRM statuses, merging extra emails to CRM notes, skipping invalid rows) via a well-crafted prompt to Gemini-2.5-Flash.
- **Clean Architecture**: Strong types (`types/index.ts`) and clear separation between routes, controllers, and services on the backend.
