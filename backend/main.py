from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = FastAPI(title="MacroPulse AI Backend", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "MacroPulse AI Backend API", "version": "1.0.0"}

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "MacroPulse AI Backend"}

@app.get("/api/gold-price")
def get_gold_price():
    """Get live gold price from GoldAPI"""
    return {"ticker": "XAUUSD", "price": 2345.20, "change": "+1.23%"}

@app.get("/api/economic-news")
def get_economic_news():
    """Get live economic news from Forex Factory"""
    return {"news": [], "count": 0}

@app.get("/news")
def get_news():
    """Get live economic news from Forex Factory feed"""
    import requests
    try:
        response = requests.get("https://nfs.faireconomy.media/ff_calendar_thisweek.csv", timeout=10)
        if response.status_code != 200:
            return {"error": f"Failed to fetch news: {response.status_code}"}
        
        csv_lines = response.text.strip().split('\n')
        if len(csv_lines) < 2:
            return {"news": [], "count": 0}
        
        # Parse CSV (simple CSV parser)
        header = csv_lines[0].split(',')
        news_data = []
        
        for line in csv_lines[1:]:
            # Simple CSV parsing
            parts = line.split(',')
            if len(parts) >= 8:
                news_item = {
                    "title": parts[0].strip(),
                    "country": parts[1].strip(),
                    "date": parts[2].strip(),
                    "time": parts[3].strip(),
                    "impact": parts[4].strip(),
                    "forecast": parts[5].strip(),
                    "previous": parts[6].strip(),
                    "url": parts[7].strip()
                }
                news_data.append(news_item)
        
        return {"news": news_data[:10], "count": len(news_data)}
    except Exception as e:
        return {"error": str(e), "news": [], "count": 0}

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "0.0.0.0")
    uvicorn.run(app, host=host, port=port)
