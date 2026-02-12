
import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Mood, MoodLog } from '../types';
import { MOOD_COLORS, MOOD_EMOJIS } from '../constants';

interface Props {
  logs: MoodLog[];
  onLogMood: (mood: Mood) => void;
}

const MoodTracker: React.FC<Props> = ({ logs, onLogMood }) => {
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);

  const chartData = logs.slice(-7).map(log => ({
    date: new Date(log.date).toLocaleDateString('en-US', { weekday: 'short' }),
    value: ['Rough', 'Down', 'Okay', 'Good', 'Great'].indexOf(log.mood) + 1
  }));

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
      <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <i className="fa-solid fa-heart text-rose-400"></i>
        How are you feeling?
      </h2>

      <div className="flex justify-between items-center mb-8 bg-slate-50 p-4 rounded-2xl">
        {(Object.keys(MOOD_EMOJIS) as Mood[]).map((mood) => (
          <button
            key={mood}
            onClick={() => onLogMood(mood)}
            className="flex flex-col items-center gap-2 transition-transform hover:scale-110 active:scale-95"
          >
            <span className="text-4xl">{MOOD_EMOJIS[mood]}</span>
            <span className={`text-xs font-medium ${MOOD_COLORS[mood]}`}>{mood}</span>
          </button>
        ))}
      </div>

      <div className="h-48 w-full mt-4">
        <h3 className="text-sm font-semibold text-slate-500 mb-2">Weekly Progress</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="date" hide />
            <YAxis hide domain={[0, 6]} />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#38bdf8" 
              strokeWidth={3} 
              dot={{ r: 4, fill: '#38bdf8' }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MoodTracker;
