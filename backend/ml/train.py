from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
import pickle

training_data = [
    ("sql injection attempt", "SQL Injection"),
    ("union select attack", "SQL Injection"),
    ("drop table users", "SQL Injection"),

    ("multiple failed login attempts", "Brute Force"),
    ("password guessing attack", "Brute Force"),
    ("too many login requests", "Brute Force"),

    ("network scan detected", "Port Scan"),
    ("nmap scan found", "Port Scan"),
    ("port enumeration attack", "Port Scan"),
]

texts = [x[0] for x in training_data]
labels = [x[1] for x in training_data]

vectorizer = CountVectorizer()
X = vectorizer.fit_transform(texts)

model = MultinomialNB()
model.fit(X, labels)

pickle.dump(model, open("backend/ml/model.pkl", "wb"))
pickle.dump(vectorizer, open("backend/ml/vectorizer.pkl", "wb"))

print("Model trained successfully")