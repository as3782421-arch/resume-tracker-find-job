import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

export default function ScoreMeter({ score }) {
  let pathColor = '#ef4444'; // red
  let trailColor = '#451a1e';
  
  if (score >= 80) {
    pathColor = '#22c55e'; // green
    trailColor = '#0f3d1f';
  } else if (score >= 50) {
    pathColor = '#eab308'; // yellow
    trailColor = '#423712';
  }

  return (
    <div className="w-48 h-48 mx-auto relative">
      <CircularProgressbar
        value={score}
        text={`${score}%`}
        strokeWidth={8}
        styles={buildStyles({
          pathColor,
          textColor: '#fff',
          trailColor,
          textSize: '22px',
          strokeLinecap: 'round',
        })}
      />
      <div className="absolute inset-0 flex items-center justify-center mt-24">
         <span className="text-slate-400 text-sm font-medium mt-6">Match Score</span>
      </div>
    </div>
  );
}
