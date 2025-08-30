from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime
from bson import ObjectId

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI(title="CineFlix4K API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

class Movie(BaseModel):
    id: Optional[str] = None
    title: str
    image: str
    year: Optional[str] = None
    rating: Optional[float] = None
    genre: Optional[str] = None
    description: Optional[str] = None
    streaming_urls: Optional[List[str]] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)

class Series(BaseModel):
    id: Optional[str] = None
    title: str
    image: str
    year: Optional[str] = None
    rating: Optional[float] = None
    seasons: Optional[int] = None
    episodes: Optional[int] = None
    genre: Optional[str] = None
    description: Optional[str] = None
    streaming_urls: Optional[List[str]] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)

class Anime(BaseModel):
    id: Optional[str] = None
    title: str
    image: str
    year: Optional[str] = None
    rating: Optional[float] = None
    episodes: Optional[int] = None
    status: Optional[str] = None
    genre: Optional[str] = None
    description: Optional[str] = None
    streaming_urls: Optional[List[str]] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)

class Channel(BaseModel):
    id: Optional[str] = None
    name: str
    logo: str
    category: str
    is_live: Optional[bool] = True
    quality: Optional[str] = None
    streaming_url: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class User(BaseModel):
    id: Optional[str] = None
    name: str
    email: str
    password_hash: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    favorites_movies: Optional[List[str]] = []
    favorites_series: Optional[List[str]] = []
    favorites_animes: Optional[List[str]] = []
    favorites_channels: Optional[List[str]] = []

class Rating(BaseModel):
    id: Optional[str] = None
    user_id: str
    content_id: str
    content_type: str  # movie, series, anime
    rating: int  # 1-5 stars
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Helper functions
class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

    @classmethod
    def __modify_schema__(cls, field_schema):
        field_schema.update(type="string")

def serialize_doc(doc):
    """Convert MongoDB document to dict with string _id"""
    if doc:
        doc['id'] = str(doc.get('_id'))
        if '_id' in doc:
            del doc['_id']
    return doc

# Basic routes
@api_router.get("/")
async def root():
    return {"message": "CineFlix4K API", "version": "1.0.0"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Movies endpoints
@api_router.get("/movies", response_model=List[Movie])
async def get_movies():
    """Get all movies"""
    movies = await db.movies.find().to_list(1000)
    return [Movie(**serialize_doc(movie)) for movie in movies]

@api_router.post("/movies", response_model=Movie)
async def create_movie(movie: Movie):
    """Create a new movie"""
    movie_dict = movie.dict(exclude={'id'})
    result = await db.movies.insert_one(movie_dict)
    created_movie = await db.movies.find_one({"_id": result.inserted_id})
    return Movie(**serialize_doc(created_movie))

@api_router.get("/movies/{movie_id}", response_model=Movie)
async def get_movie(movie_id: str):
    """Get a specific movie"""
    try:
        movie = await db.movies.find_one({"_id": ObjectId(movie_id)})
        if not movie:
            raise HTTPException(status_code=404, detail="Movie not found")
        return Movie(**serialize_doc(movie))
    except Exception:
        raise HTTPException(status_code=404, detail="Movie not found")

# Series endpoints
@api_router.get("/series", response_model=List[Series])
async def get_series():
    """Get all series"""
    series = await db.series.find().to_list(1000)
    return [Series(**serialize_doc(serie)) for serie in series]

@api_router.post("/series", response_model=Series)
async def create_series(series: Series):
    """Create a new series"""
    series_dict = series.dict(exclude={'id'})
    result = await db.series.insert_one(series_dict)
    created_series = await db.series.find_one({"_id": result.inserted_id})
    return Series(**serialize_doc(created_series))

@api_router.get("/series/{series_id}", response_model=Series)
async def get_series_by_id(series_id: str):
    """Get a specific series"""
    try:
        series = await db.series.find_one({"_id": ObjectId(series_id)})
        if not series:
            raise HTTPException(status_code=404, detail="Series not found")
        return Series(**serialize_doc(series))
    except Exception:
        raise HTTPException(status_code=404, detail="Series not found")

# Animes endpoints
@api_router.get("/animes", response_model=List[Anime])
async def get_animes():
    """Get all animes"""
    animes = await db.animes.find().to_list(1000)
    return [Anime(**serialize_doc(anime)) for anime in animes]

@api_router.post("/animes", response_model=Anime)
async def create_anime(anime: Anime):
    """Create a new anime"""
    anime_dict = anime.dict(exclude={'id'})
    result = await db.animes.insert_one(anime_dict)
    created_anime = await db.animes.find_one({"_id": result.inserted_id})
    return Anime(**serialize_doc(created_anime))

@api_router.get("/animes/{anime_id}", response_model=Anime)
async def get_anime(anime_id: str):
    """Get a specific anime"""
    try:
        anime = await db.animes.find_one({"_id": ObjectId(anime_id)})
        if not anime:
            raise HTTPException(status_code=404, detail="Anime not found")
        return Anime(**serialize_doc(anime))
    except Exception:
        raise HTTPException(status_code=404, detail="Anime not found")

# Channels endpoints
@api_router.get("/channels", response_model=List[Channel])
async def get_channels():
    """Get all channels"""
    channels = await db.channels.find().to_list(1000)
    return [Channel(**serialize_doc(channel)) for channel in channels]

@api_router.get("/channels/category/{category}")
async def get_channels_by_category(category: str):
    """Get channels by category"""
    channels = await db.channels.find({"category": category}).to_list(1000)
    return [Channel(**serialize_doc(channel)) for channel in channels]

@api_router.post("/channels", response_model=Channel)
async def create_channel(channel: Channel):
    """Create a new channel"""
    channel_dict = channel.dict(exclude={'id'})
    result = await db.channels.insert_one(channel_dict)
    created_channel = await db.channels.find_one({"_id": result.inserted_id})
    return Channel(**serialize_doc(created_channel))

# User endpoints (for future authentication)
@api_router.post("/users", response_model=User)
async def create_user(user: User):
    """Create a new user"""
    # Check if user already exists
    existing_user = await db.users.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="User already exists")
    
    user_dict = user.dict(exclude={'id'})
    result = await db.users.insert_one(user_dict)
    created_user = await db.users.find_one({"_id": result.inserted_id})
    return User(**serialize_doc(created_user))

@api_router.get("/users/{user_id}", response_model=User)
async def get_user(user_id: str):
    """Get a specific user"""
    try:
        user = await db.users.find_one({"_id": ObjectId(user_id)})
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        return User(**serialize_doc(user))
    except Exception:
        raise HTTPException(status_code=404, detail="User not found")

# Ratings endpoints
@api_router.post("/ratings", response_model=Rating)
async def create_rating(rating: Rating):
    """Create or update a rating"""
    # Check if rating already exists for this user and content
    existing_rating = await db.ratings.find_one({
        "user_id": rating.user_id,
        "content_id": rating.content_id,
        "content_type": rating.content_type
    })
    
    if existing_rating:
        # Update existing rating
        await db.ratings.update_one(
            {"_id": existing_rating["_id"]},
            {"$set": {"rating": rating.rating, "created_at": datetime.utcnow()}}
        )
        updated_rating = await db.ratings.find_one({"_id": existing_rating["_id"]})
        return Rating(**serialize_doc(updated_rating))
    else:
        # Create new rating
        rating_dict = rating.dict(exclude={'id'})
        result = await db.ratings.insert_one(rating_dict)
        created_rating = await db.ratings.find_one({"_id": result.inserted_id})
        return Rating(**serialize_doc(created_rating))

@api_router.get("/ratings/content/{content_id}")
async def get_content_ratings(content_id: str):
    """Get all ratings for a specific content"""
    ratings = await db.ratings.find({"content_id": content_id}).to_list(1000)
    
    if not ratings:
        return {"average_rating": 0, "total_ratings": 0, "ratings": []}
    
    total_rating = sum(rating["rating"] for rating in ratings)
    average_rating = total_rating / len(ratings)
    
    return {
        "average_rating": round(average_rating, 1),
        "total_ratings": len(ratings),
        "ratings": [Rating(**serialize_doc(rating)) for rating in ratings]
    }

@api_router.get("/ratings/user/{user_id}")
async def get_user_ratings(user_id: str):
    """Get all ratings by a specific user"""
    ratings = await db.ratings.find({"user_id": user_id}).to_list(1000)
    return [Rating(**serialize_doc(rating)) for rating in ratings]

# Search endpoint
@api_router.get("/search")
async def search_content(q: str):
    """Search across movies, series, animes, and channels"""
    if not q:
        raise HTTPException(status_code=400, detail="Search query is required")
    
    # Search in movies
    movies = await db.movies.find(
        {"title": {"$regex": q, "$options": "i"}}
    ).to_list(10)
    
    # Search in series
    series = await db.series.find(
        {"title": {"$regex": q, "$options": "i"}}
    ).to_list(10)
    
    # Search in animes
    animes = await db.animes.find(
        {"title": {"$regex": q, "$options": "i"}}
    ).to_list(10)
    
    # Search in channels
    channels = await db.channels.find(
        {"name": {"$regex": q, "$options": "i"}}
    ).to_list(10)
    
    return {
        "movies": [Movie(**serialize_doc(movie)) for movie in movies],
        "series": [Series(**serialize_doc(serie)) for serie in series],
        "animes": [Anime(**serialize_doc(anime)) for anime in animes],
        "channels": [Channel(**serialize_doc(channel)) for channel in channels]
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()