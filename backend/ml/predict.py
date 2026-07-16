import pickle

model = pickle.load(
    open("backend/ml/model.pkl", "rb")
)

vectorizer = pickle.load(
    open("backend/ml/vectorizer.pkl", "rb")
)

def predict_threat(text):
    X = vectorizer.transform([text])
    return model.predict(X)[0]