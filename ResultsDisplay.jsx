import ScoreMeter from './ScoreMeter';
import { CheckCircle2, XCircle, Lightbulb, BarChart2 } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

export default function ResultsDisplay({ result }) {
  if (!result) return null;

  const { score, matchedSkills, missingSkills, suggestions } = result;

  const matchData = [
    { name: 'Matched', value: matchedSkills.length || 1 },
    { name: 'Missing', value: missingSkills.length || 0.1 } 
  ];
  
  const COLORS = ['#22c55e', '#ef4444'];

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
          <BarChart2 className="text-primary" />
          <span>Analysis Results</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700 flex flex-col items-center justify-center">
          <ScoreMeter score={score} />
        </div>
        
        <div className="bg-slate-800/30 rounded-2xl p-6 border border-slate-700 flex flex-col justify-center">
            <h3 className="text-lg font-medium text-slate-200 mb-4 text-center">Skills Breakdown</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={matchData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {matchData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '0.5rem' }}
                    itemStyle={{ color: '#f8fafc' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center space-x-6 mt-4">
               <div className="flex items-center space-x-2">
                 <div className="w-3 h-3 rounded-full bg-green-500"></div>
                 <span className="text-sm text-slate-300">Matched ({matchedSkills.length})</span>
               </div>
               <div className="flex items-center space-x-2">
                 <div className="w-3 h-3 rounded-full bg-red-500"></div>
                 <span className="text-sm text-slate-300">Missing ({missingSkills.length})</span>
               </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="text-green-500" />
            <h3 className="text-lg font-medium text-white">Matched Skills</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {matchedSkills.length > 0 ? matchedSkills.map((skill, idx) => (
              <span key={idx} className="bg-green-500/10 text-green-400 border border-green-500/20 px-3 py-1 rounded-full text-sm font-medium">
                {skill}
              </span>
            )) : <span className="text-slate-400 text-sm">No significant skills matched.</span>}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <XCircle className="text-red-500" />
            <h3 className="text-lg font-medium text-white">Missing Skills</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {missingSkills.length > 0 ? missingSkills.map((skill, idx) => (
              <span key={idx} className="bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-1 rounded-full text-sm font-medium">
                {skill}
              </span>
            )) : <span className="text-slate-400 text-sm">No missing skills detected!</span>}
          </div>
        </div>
      </div>

      <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Lightbulb className="text-yellow-400" />
          <h3 className="text-lg font-medium text-white">AI Suggestions for Improvement</h3>
        </div>
        <ul className="space-y-3">
          {suggestions.map((suggestion, idx) => (
            <li key={idx} className="flex items-start space-x-3 text-slate-300">
              <span className="mt-1 text-primary text-xs">●</span>
              <span>{suggestion}</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
