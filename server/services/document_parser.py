#!/usr/bin/env python3
import os
import re
import sys
from typing import List, Optional, Tuple
from datetime import datetime, date
from pathlib import Path
import tempfile

# Document parsing imports
try:
    from docx import Document
    from pdfminer.high_level import extract_text
    from pdfminer.layout import LAParams
    import nltk
    from dateutil import parser as date_parser
except ImportError as e:
    print(f"Warning: Missing dependency: {e}", file=sys.stderr)
    raise


class DocumentParser:
    def __init__(self):
        self._setup_nltk()
    
    def _setup_nltk(self):
        """Download VADER lexicon if not present"""
        try:
            nltk.data.find('sentiment/vader_lexicon')
        except LookupError:
            nltk.download('vader_lexicon')
    
    def parse_text_content(self, content: str) -> List[str]:
        """Parse raw text content into lines"""
        lines = content.strip().split('\n')
        return [line.strip() for line in lines if line.strip()]
    
    def parse_txt_file(self, file_path: str) -> List[str]:
        """Parse .txt file and return lines"""
        try:
            with open(file_path, 'r', encoding='utf-8') as file:
                content = file.read()
            return self.parse_text_content(content)
        except Exception as e:
            raise ValueError(f"Error parsing TXT file: {str(e)}")
    
    def parse_docx_file(self, file_path: str) -> List[str]:
        """Parse .docx file and return lines"""
        try:
            doc = Document(file_path)
            lines = []
            for paragraph in doc.paragraphs:
                if paragraph.text.strip():
                    lines.append(paragraph.text.strip())
            return lines
        except Exception as e:
            raise ValueError(f"Error parsing DOCX file: {str(e)}")
    
    def parse_pdf_file(self, file_path: str) -> List[str]:
        """Parse .pdf file and return lines"""
        try:
            # Use LAParams for better text extraction
            laparams = LAParams(
                line_margin=0.5,
                word_margin=0.1,
                char_margin=2.0,
                boxes_flow=0.5,
                detect_vertical=False
            )
            
            text = extract_text(file_path, laparams=laparams)
            return self.parse_text_content(text)
        except Exception as e:
            raise ValueError(f"Error parsing PDF file: {str(e)}")
    
    def parse_file(self, file_path: str, file_extension: str) -> List[str]:
        """Parse file based on extension"""
        file_extension = file_extension.lower()
        
        if file_extension == '.txt':
            return self.parse_txt_file(file_path)
        elif file_extension == '.docx':
            return self.parse_docx_file(file_path)
        elif file_extension == '.pdf':
            return self.parse_pdf_file(file_path)
        else:
            raise ValueError(f"Unsupported file type: {file_extension}")
    
    def save_temp_file(self, file_content: bytes, filename: str) -> Tuple[str, str]:
        """Save uploaded file content to temp file and return path and extension"""
        file_extension = Path(filename).suffix
        
        with tempfile.NamedTemporaryFile(delete=False, suffix=file_extension) as temp_file:
            temp_file.write(file_content)
            temp_path = temp_file.name
        
        return temp_path, file_extension
    
    def cleanup_temp_file(self, file_path: str):
        """Remove temporary file"""
        try:
            os.unlink(file_path)
        except OSError:
            pass  # File might already be deleted
    
    def extract_dates_from_text(self, text: str) -> List[date]:
        """Extract dates from text using various patterns"""
        dates = []
        
        # Common date patterns
        date_patterns = [
            r'\b\d{4}-\d{1,2}-\d{1,2}\b',  # YYYY-MM-DD
            r'\b\d{1,2}[-/]\d{1,2}[-/]\d{4}\b',  # MM-DD-YYYY or MM/DD/YYYY
            r'\b\d{1,2}[-/]\d{1,2}[-/]\d{2}\b',  # MM-DD-YY or MM/DD/YY
            r'\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{1,2},? \d{4}\b',  # Month DD, YYYY
            r'\b\d{1,2} (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{4}\b',  # DD Month YYYY
        ]
        
        for pattern in date_patterns:
            matches = re.finditer(pattern, text, re.IGNORECASE)
            for match in matches:
                try:
                    parsed_date = date_parser.parse(match.group(), fuzzy=True).date()
                    dates.append(parsed_date)
                except (ValueError, TypeError):
                    continue
        
        return dates