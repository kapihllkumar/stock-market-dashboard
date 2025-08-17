from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import yfinance as yf
from datetime import datetime, timedelta
import pandas as pd
from . import models, database
from .database import SessionLocal, engine
from pydantic import BaseModel

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.on_event("startup")
def startup():
    db = SessionLocal()
    try:
        if db.query(models.Company).count() == 0:
            companies = [
                {"symbol": "AAPL", "name": "Apple Inc."},
                {"symbol": "MSFT", "name": "Microsoft Corporation"},
                {"symbol": "GOOGL", "name": "Alphabet Inc."},
                {"symbol": "AMZN", "name": "Amazon.com Inc."},
                {"symbol": "META", "name": "Meta Platforms Inc."},
                {"symbol": "TSLA", "name": "Tesla Inc."},
                {"symbol": "JPM", "name": "JPMorgan Chase & Co."},
                {"symbol": "V", "name": "Visa Inc."},
                {"symbol": "WMT", "name": "Walmart Inc."},
                {"symbol": "NVDA", "name": "NVIDIA Corporation"},
            ]
            for company in companies:
                db_company = models.Company(**company)
                db.add(db_company)
            db.commit()
    finally:
        db.close()

class StockData(BaseModel):
    date: str
    open: float
    high: float
    low: float
    close: float
    volume: int

class CompanyInfo(BaseModel):
    symbol: str
    name: str
    current_price: float
    day_high: float
    day_low: float
    fifty_two_week_high: float
    fifty_two_week_low: float
    volume: int
    avg_volume: int

@app.get("/companies/", response_model=list[CompanyInfo])
def get_companies(db: Session = Depends(get_db)):
    companies = db.query(models.Company).all()
    result = []
    for company in companies:
        ticker = yf.Ticker(company.symbol)
        info = ticker.info
        result.append(CompanyInfo(
            symbol=company.symbol,
            name=company.name,
            current_price=info.get('currentPrice', 0),
            day_high=info.get('dayHigh', 0),
            day_low=info.get('dayLow', 0),
            fifty_two_week_high=info.get('fiftyTwoWeekHigh', 0),
            fifty_two_week_low=info.get('fiftyTwoWeekLow', 0),
            volume=info.get('volume', 0),
            avg_volume=info.get('averageVolume', 0)
        ))
    return result

@app.get("/stock/{symbol}", response_model=list[StockData])
def get_stock_data(symbol: str, period: str = "1mo"):
    ticker = yf.Ticker(symbol)
    hist = ticker.history(period=period)
    hist.reset_index(inplace=True)
    hist['Date'] = hist['Date'].dt.strftime('%Y-%m-%d')
    data = hist[['Date', 'Open', 'High', 'Low', 'Close', 'Volume']]
    data.columns = ['date', 'open', 'high', 'low', 'close', 'volume']
    return data.to_dict('records')

@app.get("/company/{symbol}", response_model=CompanyInfo)
def get_company_info(symbol: str, db: Session = Depends(get_db)):
    company = db.query(models.Company).filter(models.Company.symbol == symbol).first()
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")
    
    ticker = yf.Ticker(symbol)
    info = ticker.info
    
    return CompanyInfo(
        symbol=company.symbol,
        name=company.name,
        current_price=info.get('currentPrice', 0),
        day_high=info.get('dayHigh', 0),
        day_low=info.get('dayLow', 0),
        fifty_two_week_high=info.get('fiftyTwoWeekHigh', 0),
        fifty_two_week_low=info.get('fiftyTwoWeekLow', 0),
        volume=info.get('volume', 0),
        avg_volume=info.get('averageVolume', 0)
    )