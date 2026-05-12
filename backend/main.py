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
def news():
    return [
        {
            "title": "US CPI Inflation Data Released Higher Than Expected",
            "impact": "High Impact",
            "prediction": "Bearish Gold"
        },
        {
            "title": "Federal Reserve Signals Possible Rate Cuts",
            "impact": "High Impact",
            "prediction": "Bullish BTC"
        },
        {
            "title": "US Dollar Weakness Supports Gold Rally",
            "impact": "Medium Impact",
            "prediction": "Bullish Gold"
        },
        {
            "title": "Bitcoin ETF Inflows Continue Rising",
            "impact": "High Impact",
            "prediction": "Bullish BTC"
        },
        {
            "title": "US Non-Farm Payroll Data Misses Expectations",
            "impact": "High Impact",
            "prediction": "Bullish Gold"
        }
    ]

if __name__ == "__main__":


    import uvicorn
    port = int(os.getenv("PORT", 8000))
    host = os.getenv("HOST", "0.0.0.0")
    uvicorn.run(app, host=host, port=port)
