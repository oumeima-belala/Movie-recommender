import pandas as pd
import pickle
from sklearn.metrics.pairwise import cosine_similarity

movies = pd.read_csv("ml-latest-small/movies.csv")
ratings = pd.read_csv("ml-latest-small/ratings.csv")

user_movie_matrix = ratings.pivot_table(
    index='userId',
    columns='movieId',
    values='rating'
).fillna(0)

user_similarity = cosine_similarity(user_movie_matrix)

pickle.dump(user_movie_matrix, open("models/user_movie_matrix.pkl", "wb"))
pickle.dump(user_similarity, open("models/user_similarity.pkl", "wb"))
pickle.dump(movies, open("models/movies.pkl", "wb"))