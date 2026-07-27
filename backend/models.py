from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, create_engine
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime
import os

# We will temporarily use sqlite for testing if DATABASE_URL is not set
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./nexus-go.db")

Base = declarative_base()

class Repository(Base):
    __tablename__ = "repositories"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    url = Column(String, unique=True, index=True)
    owner = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    metrics = relationship("RepositoryMetrics", back_populates="repository", uselist=False)

class RepositoryMetrics(Base):
    __tablename__ = "repository_metrics"
    
    id = Column(Integer, primary_key=True, index=True)
    repository_id = Column(Integer, ForeignKey("repositories.id"), unique=True)
    total_files = Column(Integer, default=0)
    total_loc = Column(Integer, default=0)
    complexity_score = Column(Float, default=0.0)
    last_scanned = Column(DateTime, default=datetime.utcnow)
    
    repository = relationship("Repository", back_populates="metrics")

engine = create_engine(
    DATABASE_URL, 
    connect_args={"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
)
Base.metadata.create_all(bind=engine)
