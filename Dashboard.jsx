import { useState, useEffect } from 'react';
import UploadForm from '../components/UploadForm';
import ResultsDisplay from '../components/ResultsDisplay';
import api from '../api/axios';
import { Clock, History, FileText } from 'lucide-react';

export default function Dashboard() {
  const [currentResult, setCurrentResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await api.get('/resume/history');
      setHistory(res.data);
    } catch (err) {
      console.error('Error fetching history:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Left Column: Upload & Current Result */}
      <div className="flex-1 space-y-6">
        <UploadForm onResult={(result) => {
          setCurrentResult(result);
          fetchHistory();
        }} />
        
        {currentResult && <ResultsDisplay result={currentResult} />}
      </div>

      {/* Right Column: History */}
      <div className="w-full lg:w-80 space-y-4">
        <h3 className="text-xl font-semibold flex items-center space-x-2 text-white">
          <History size={20} className="text-primary" />
          <span>Past Analysis</span>
        </h3>
        
        <div className="space-y-3">
          {loading ? (
            <div className="text-slate-400">Loading history...</div>
          ) : history.length === 0 ? (
            <div className="glass-panel p-4 text-center text-slate-400 text-sm">
              No previous analyses found.
            </div>
          ) : (
            history.map((item) => (
              <div 
                key={item._id} 
                className="glass-panel p-4 hover:border-primary/50 transition-colors cursor-pointer"
                onClick={() => setCurrentResult(item)}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center space-x-2 truncate pr-2">
                    <FileText size={16} className="text-slate-400 flex-shrink-0" />
                    <span className="text-sm font-medium text-slate-200 truncate" title={item.filename}>
                      {item.filename}
                    </span>
                  </div>
                  <div className={`px-2 py-0.5 rounded text-xs font-bold ${
                    item.score >= 80 ? 'bg-green-500/20 text-green-400' :
                    item.score >= 50 ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {item.score}%
                  </div>
                </div>
                <div className="flex items-center space-x-1 text-xs text-slate-500">
                  <Clock size={12} />
                  <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
