from sqlalchemy import Column, String
from .database import Base

class Company(Base):
    __tablename__ = "companies"
    
    symbol = Column(String, primary_key=True, index=True)
    name = Column(String)