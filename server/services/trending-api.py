#!/usr/bin/env python3
import os
import json
import sys
import tempfile
from typing import Optional
from pathlib import Path

from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.responses import Response
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

# Import our services
from document_parser import DocumentParser
from trending_analyzer import TrendingAnalyzer, AnalyzeResponse


app = FastAPI(title="Trending Article Analyzer", version="1.0.0")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
document_parser = DocumentParser()
trending_analyzer = TrendingAnalyzer()

# Store last analysis results for CSV export
last_analysis_results = {}


@app.post("/analyze")
async def analyze_trending(
    mode: str = Form(...),  # 'paste' or 'upload'
    text: Optional[str] = Form(None),
    line_type: str = Form(default='mixed'),  # 'headline', 'url', or 'mixed'
    file: Optional[UploadFile] = File(None)
):
    """Analyze trending articles from pasted text or uploaded file"""
    
    try:
        lines = []
        
        if mode == 'paste':
            if not text:
                raise HTTPException(status_code=400, detail="Text content is required for paste mode")
            lines = document_parser.parse_text_content(text)
            
        elif mode == 'upload':
            if not file:
                raise HTTPException(status_code=400, detail="File is required for upload mode")
            
            # Read file content
            file_content = await file.read()
            if not file_content:
                raise HTTPException(status_code=400, detail="Uploaded file is empty")
            
            # Save to temporary file and parse
            filename = file.filename or "uploaded_file"
            temp_path, file_extension = document_parser.save_temp_file(file_content, filename)
            
            try:
                lines = document_parser.parse_file(temp_path, file_extension)
            finally:
                document_parser.cleanup_temp_file(temp_path)
        else:
            raise HTTPException(status_code=400, detail="Mode must be 'paste' or 'upload'")
        
        if not lines:
            raise HTTPException(status_code=400, detail="No content found to analyze")
        
        # Perform trending analysis
        analysis_result = trending_analyzer.analyze(lines, line_type)
        
        # Store results for CSV export
        session_id = f"analysis_{hash(str(analysis_result.items))}"
        last_analysis_results[session_id] = analysis_result
        
        # Convert to JSON-serializable format
        items_json = []
        for item in analysis_result.items:
            items_json.append({
                "title": item.title,
                "mentions": item.mentions,
                "latest_date": item.latest_date.isoformat() if item.latest_date else None,
                "avg_sentiment": item.avg_sentiment,
                "heat_score": item.heat_score,
                "sources": item.sources,
                "explain_why": item.explain_why
            })
        
        response_data = {
            "items": items_json,
            "summary": analysis_result.summary,
            "session_id": session_id
        }
        
        return response_data
        
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


@app.get("/export-csv")
async def export_csv(session_id: str):
    """Export last analysis results as CSV"""
    
    if session_id not in last_analysis_results:
        raise HTTPException(status_code=404, detail="Analysis results not found")
    
    analysis_result = last_analysis_results[session_id]
    
    # Generate CSV content
    csv_lines = [
        "Rank,Title,Mentions,Latest Date,Avg Sentiment,Heat Score,Sources,Explain Why"
    ]
    
    for idx, item in enumerate(analysis_result.items, 1):
        sources_str = "; ".join(item.sources) if item.sources else ""
        latest_date_str = item.latest_date.isoformat() if item.latest_date else ""
        sentiment_str = f"{item.avg_sentiment:.3f}" if item.avg_sentiment is not None else ""
        
        # Escape commas and quotes in CSV
        title_escaped = f'"{item.title.replace(chr(34), chr(34)*2)}"'
        explain_escaped = f'"{item.explain_why.replace(chr(34), chr(34)*2)}"'
        sources_escaped = f'"{sources_str.replace(chr(34), chr(34)*2)}"' if sources_str else ""
        
        csv_line = f"{idx},{title_escaped},{item.mentions},{latest_date_str},{sentiment_str},{item.heat_score},{sources_escaped},{explain_escaped}"
        csv_lines.append(csv_line)
    
    csv_content = "\n".join(csv_lines)
    
    return Response(
        content=csv_content,
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=trending_articles.csv"}
    )


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "trending-analyzer"}


def main():
    """Run the FastAPI server"""
    port = int(os.environ.get("TRENDING_PORT", 8001))
    uvicorn.run(app, host="0.0.0.0", port=port)


if __name__ == "__main__":
    main()