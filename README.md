# AI Resume Analyzer

A full-stack web application that uses AI to analyze resumes against job descriptions, providing a match score, missing skills, and improvement suggestions.

## Tech Stack
- **Frontend**: React.js, Vite, Tailwind CSS, Recharts
- **Backend**: Node.js, Express, MongoDB (Mongoose)
- **AI Microservice**: Python, Flask, spaCy, Scikit-learn

## Setup Instructions

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` folder.
2. Run `npm install` to install dependencies.
3. Ensure you have MongoDB running locally on port 27017, or update the `MONGO_URI` in `backend/.env`.
4. Start the server: `npm run dev` (runs on `http://localhost:5000`).

### 2. AI Microservice Setup
1. Open a terminal and navigate to the `ai-service` folder.
2. Create a virtual environment: `python -m venv venv`
3. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`
4. Install requirements: `pip install -r requirements.txt`
5. Download the spaCy English model: `python -m spacy download en_core_web_sm`
6. Start the Flask app: `python app.py` (runs on `http://localhost:5001`).

### 3. Frontend Setup
1. Open a terminal and navigate to the `frontend` folder.
2. Run `npm install` to install dependencies.
3. Start the Vite dev server: `npm run dev` (usually runs on `http://localhost:5173`).

## Sample Test Data
You can test the application by registering a new account and using the following dummy information.

**Sample Job Description**:
"We are looking for a Software Engineer with experience in React, Node.js, and Python. You should know how to build REST APIs and have a solid understanding of MongoDB and SQL databases. Strong problem-solving skills and teamwork are essential."

**Sample Resume (Create a dummy PDF/DOCX or just know it will be extracted to text)**:
"John Doe - Full Stack Developer. Experience with object-oriented programming. Familiar with Python for scripting but mainly focused on frontend development. Strong teamwork and communication skills. Built apps using plain HTML and CSS."

*(This should yield missing skills for "Node.js", "SQL", "React", "MongoDB", resulting in a lower score and AI suggestions to add those skills!)*
