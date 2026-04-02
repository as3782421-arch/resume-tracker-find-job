from flask import Flask, request, jsonify
from flask_cors import CORS
from nlp_utils import analyze_resume_vs_job

app = Flask(__name__)
CORS(app)

@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.json
    resume_text = data.get('resumeText', '')
    job_description = data.get('jobDescription', '')

    if not resume_text or not job_description:
        return jsonify({"error": "Missing resumeText or jobDescription"}), 400

    result = analyze_resume_vs_job(resume_text, job_description)
    return jsonify(result)

if __name__ == '__main__':
    app.run(port=5001, debug=True)
