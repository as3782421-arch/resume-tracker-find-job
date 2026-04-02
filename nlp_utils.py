import spacy
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import re

# Load spaCy English model or notify download required
try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    raise OSError("Please run 'python -m spacy download en_core_web_sm' before running the app.")

def extract_skills(text):
    """
    Extracts potential skills (nouns/proper nouns) from text using spaCy.
    """
    doc = nlp(text.lower())
    
    extracted_terms = set()
    for token in doc:
        if token.pos_ in ['NOUN', 'PROPN'] and not token.is_stop and len(token.text) > 2:
            clean_token = re.sub(r'[^\w\s]', '', token.text)
            if clean_token:
                extracted_terms.add(clean_token)
    
    return list(extracted_terms)

def analyze_resume_vs_job(resume_text, job_desc):
    # 1. Cosine Similarity (Score Generation)
    documents = [resume_text, job_desc]
    vectorizer = TfidfVectorizer(stop_words='english')
    tfidf_matrix = vectorizer.fit_transform(documents)
    
    similarity = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0]
    score = int(similarity * 100)
    
    # 2. Extract Skills (Keyword mapping)
    resume_skills = set(extract_skills(resume_text))
    job_skills = set(extract_skills(job_desc))
    
    matched_skills = list(resume_skills.intersection(job_skills))
    missing_skills = list(job_skills.difference(resume_skills))
    
    # 3. Generate Suggestions
    suggestions = []
    if score < 40:
        suggestions.append("Your resume needs significant improvement to match this role.")
    elif score < 70:
        suggestions.append("Good start, but consider adding more keywords from the job description.")
    else:
        suggestions.append("Great match! Your resume aligns well with the job requirements.")

    if len(missing_skills) > 0:
        suggestions.append(f"Consider adding missing skills to your resume: {', '.join(missing_skills[:5])}.")
        
    suggestions.append("Focus on measurable achievements to highlight your impact in past roles.")
    
    return {
        "score": max(5, score), # Ensuring a minimum score
        "matchedSkills": matched_skills[:15],
        "missingSkills": missing_skills[:15],
        "suggestions": suggestions
    }
