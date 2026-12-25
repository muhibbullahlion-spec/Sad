'use client';
import { useState, useEffect } from 'react';

export default function Home() {
  // ১. ক্লিক কাউন্টার স্টেট
  const [count, setCount] = useState(0);

  // ২. টাইমার স্টেট (সেকেন্ড)
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  // পেজ চালু হলে আগের সেভ করা ডাটা লোড হবে
  useEffect(() => {
    const savedCount = localStorage.getItem('focus_count');
    const savedSeconds = localStorage.getItem('focus_seconds');
    if (savedCount) setCount(Number(savedCount));
    if (savedSeconds) setSeconds(Number(savedSeconds));
  }, []);

  // টাইমার চালানোর লজিক
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((prev) => {
        const next = prev + 1;
        localStorage.setItem('focus_seconds', String(next));
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  // ক্লিক করলে কাউন্ট বাড়বে ও সেভ হবে
  const handleAdd = () => {
    const next = count + 1;
    setCount(next);
    localStorage.setItem('focus_count', String(next));
  };

  // রিসেট বাটন
  const handleReset = () => {
    setCount(0);
    setSeconds(0);
    setRunning(false);
    localStorage.removeItem('focus_count');
    localStorage.removeItem('focus_seconds');
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 w-full max-w-sm text-center">
        <h1 className="text-2xl font-bold text-teal-700 mb-6">Daily Focus</h1>

        {/* টাইমার অংশ */}
        <div className="bg-slate-50 rounded-xl p-4 mb-6">
          <p className="text-sm text-slate-500">Focus Time</p>
          <p className="text-3xl font-semibold text-slate-700 my-1">
            {seconds} sec
          </p>
          <button
            onClick={() => setRunning(!running)}
            className={`px-4 py-2 rounded-lg text-white text-sm font-medium ${
              running ? 'bg-amber-500' : 'bg-teal-600'
            }`}
          >
            {running ? 'Pause' : 'Start'}
          </button>
        </div>

        {/* কাউন্টার অংশ */}
        <div className="mb-6">
          <p className="text-sm text-slate-500">Completed Tasks / Pages</p>
          <p className="text-4xl font-bold text-teal-600 my-2">{count}</p>
          <button
            onClick={handleAdd}
            className="px-6 py-2 rounded-lg bg-teal-600 text-white font-medium active:scale-95 transition"
          >
            +1 Add
          </button>
        </div>

        {/* রিসেট */}
        <button
          onClick={handleReset}
          className="text-xs text-slate-400 underline"
        >
          Reset All
        </button>
      </div>
    </main>
  );
}
