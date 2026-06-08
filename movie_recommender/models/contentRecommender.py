import pandas as pd
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.metrics.pairwise import cosine_similarity


class ContentRecommender:

    def __init__(self, movies_path):

        self.movies = pd.read_csv(movies_path)

        cv = CountVectorizer(
            tokenizer=lambda x: x.split("|")
        )

        genre_matrix = cv.fit_transform(
            self.movies["genres"]
        )

        self.similarity = cosine_similarity(
            genre_matrix
        )

    def recommend(self, movie_title, top_n=5):

        movie = self.movies[
            self.movies["title"] == movie_title
        ]

        if movie.empty:
            return []

        idx = movie.index[0]

        scores = list(
            enumerate(self.similarity[idx])
        )

        scores = sorted(
            scores,
            key=lambda x: x[1],
            reverse=True
        )

        scores = scores[1:top_n + 1]

        return [
            self.movies.iloc[i].title
            for i, _ in scores
        ]












"""
import pandas as pd
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.feature_extraction.text import TfidfVectorizer

movies = pd.read_csv('../ml-latest-small/movies.csv')
ratings = pd.read_csv("../ml-latest-small/ratings.csv")

print(movies.head())
print(ratings.head())
print(movies.columns)
print(ratings.columns)

print(movies.shape)
print(ratings.shape)


cv = CountVectorizer(tokenizer=lambda x: x.split("|"))
genre_matrix = cv.fit_transform(movies["genres"])
print(genre_matrix.shape)


similarity = cosine_similarity(genre_matrix)

def recommend(movie_title):

    idx = movies[movies['title'] == movie_title].index[0]

    scores = list(enumerate(similarity[idx]))

    scores = sorted(
        scores,
        key=lambda x: x[1],
        reverse=True
    )

    scores = scores[1:6]

    for movie in scores:
        print(
            movies.iloc[movie[0]].title
        )

recommend("Toy Story (1995)")

"""
