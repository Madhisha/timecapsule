from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import threading
import time
import firebase_admin
from firebase_admin import credentials, firestore

# Initialize Flask
app = Flask(__name__)
CORS(app)

# Firebase Admin
cred = credentials.Certificate("serviceAccountKey.json")
firebase_admin.initialize_app(cred)
db = firestore.client()

def check_unlock_capsules():
    """Background task to automatically unlock capsules when their time comes"""
    while True:
        now = datetime.utcnow()
        capsules_ref = db.collection("capsules").where("unlocked", "==", False).stream()
        for doc_snap in capsules_ref:
            data = doc_snap.to_dict()
            unlock_time = data["unlockDate"]  # already a datetime object
            if now >= unlock_time.replace(tzinfo=None):
                # Simply unlock the capsule without sending emails
                doc_snap.reference.update({"unlocked": True})
        time.sleep(60)  # Check every 60 seconds

# Run background thread
threading.Thread(target=check_unlock_capsules, daemon=True).start()

if __name__ == "__main__":
    app.run(port=5000)
