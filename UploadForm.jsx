import { useState } from 'react';
import { UploadCloud, File, AlertCircle } from 'lucide-react';
import api from '../api/axios';

export default function UploadForm({ onResult }) {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      
      if (!validTypes.includes(selected.type) && !selected.name.endsWith('.docx')) {
        setError('Please upload a valid PDF or DOCX file.');
        setFile(null);
      } else {
        setError('');
        setFile(selected);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !jobDescription) {
      setError('Both resume file and job description are required.');
      return;
    }

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('resume', file);
    formData.append('jobDescription', jobDescription);

    try {
      const res = await api.post('/resume/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      onResult(res.data);
      setFile(null);
      setJobDescription('');
    } catch (err) {
      setError(err.response?.data?.msg || 'An error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel p-6">
      <h2 className="text-2xl font-bold mb-6 text-white">New Analysis</h2>
      
      {error && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-lg mb-4 flex items-center space-x-2 text-sm">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Job Description</label>
          <textarea
            className="w-full bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none h-32"
            placeholder="Paste the job requirements and description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            disabled={loading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Upload Resume (PDF/DOCX)</label>
          <div className="relative border-2 border-dashed border-slate-700 hover:border-primary/50 rounded-xl p-8 transition-colors text-center bg-slate-800/20 group">
            <input 
              type="file" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed" 
              onChange={handleFileChange}
              disabled={loading}
              accept=".pdf,.docx"
            />
            
            <div className="flex flex-col items-center justify-center space-y-3 pointer-events-none">
              {file ? (
                <>
                  <div className="bg-primary/20 p-3 rounded-full text-primary">
                    <File size={32} />
                  </div>
                  <div className="text-slate-200 font-medium">{file.name}</div>
                  <div className="text-slate-500 text-sm">{(file.size / 1024 / 1024).toFixed(2)} MB</div>
                </>
              ) : (
                <>
                  <div className="bg-slate-800 p-3 rounded-full text-slate-400 group-hover:text-primary transition-colors">
                    <UploadCloud size={32} />
                  </div>
                  <div className="text-slate-300 font-medium">Click or grab to upload</div>
                  <div className="text-slate-500 text-sm">PDF or DOCX formats supported</div>
                </>
              )}
            </div>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading || !file || !jobDescription}
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 text-white font-semibold py-3 flex justify-center items-center rounded-xl transition-all shadow-lg"
        >
          {loading ? (
            <span className="flex items-center space-x-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Analyzing with AI...</span>
            </span>
          ) : 'Analyze Resume'}
        </button>
      </form>
    </div>
  );
}
