import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity
import pickle

class MovieRecommender:

    def __init__(self, matrix_path, similarity_path, movies_path):

        self.user_movie_matrix = pickle.load(open(matrix_path, "rb"))
        self.user_similarity = pickle.load(open(similarity_path, "rb"))

        self.movies = pickle.load(open(movies_path, "rb"))

        self.movie_titles = self.movies.set_index("movieId")["title"]


    def get_similar_users(self, user_id, k=5):
        user_index = user_id - 1

        similarity_scores = list(enumerate(self.user_similarity[user_index]))

        similarity_scores = sorted(
            similarity_scores,
            key=lambda x: x[1],
            reverse=True
        )

        return similarity_scores[1:k + 1]

    def recommend_movies(self, user_id, k_users=5, top_n=5):

        similar_users = self.get_similar_users(user_id, k_users)

        recommended_movies = {}

        for sim_user, score in similar_users:
            user_ratings = self.user_movie_matrix.iloc[sim_user]

            for movie_id, rating in user_ratings.items():
                if rating > 0:

                    if movie_id not in recommended_movies:
                        recommended_movies[movie_id] = 0

                    recommended_movies[movie_id] += rating * score

        sorted_movies = sorted(
            recommended_movies.items(),
            key=lambda x: x[1],
            reverse=True
        )

        return [
            self.movie_titles[movie_id]
            for movie_id, _ in sorted_movies[:top_n]
        ]

