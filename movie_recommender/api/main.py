from fastapi import FastAPI
from pydantic import BaseModel
from starlette.middleware.cors import CORSMiddleware
from ..models.contentRecommender import ContentRecommender


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

recommender = ContentRecommender(
    movies_path="ml-latest-small/movies.csv"
)

class MovieRequest(BaseModel):
    title: str


@app.get("/")
def home():
    return {"message": "Movie Recommender API"}


@app.get("/recommend/{movie_title}")
def recommend_get(movie_title: str):

    recommendations = recommender.recommend(movie_title)

    return {
        "movie": movie_title,
        "recommendations": recommendations
    }



@app.post("/recommend")
def recommend(data: MovieRequest):

    movie_title = data.title

    # DataFrame interne de la classe
    movie_row = recommender.movies[
        recommender.movies["title"].str.contains(movie_title, case=False, na=False)
    ]

    if movie_row.empty:
        return {
            "movie": movie_title,
            "recommendations": []
        }

    idx = movie_row.index[0]

    scores = list(enumerate(recommender.similarity[idx]))

    scores = sorted(scores, key=lambda x: x[1], reverse=True)[1:6]

    recommendations = [
        recommender.movies.iloc[i[0]].title
        for i in scores
    ]

    return {
        "movie": movie_title,
        "recommendations": recommendations
    }












"""
from fastapi import FastAPI
from models.collabRecommender import MovieRecommender

app = FastAPI()

recommender = MovieRecommender(
    matrix_path="models/user_movie_matrix.pkl",
    similarity_path="models/user_similarity.pkl",
    movies_path="models/movies.pkl"
)


@app.get("/")
def home():
    return {"message": "Movie Recommender API is running 🚀"}


@app.get("/recommend/{user_id}")
def recommend(user_id: int):

    recommendations = recommender.recommend_movies(user_id)

    return {
        "user_id": user_id,
        "recommendations": recommendations
    }

"""