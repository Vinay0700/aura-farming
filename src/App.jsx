import { useState, useEffect } from 'react';
import WorkoutView from './components/workoutview';
import { Activity, Scale, Flame, Plus } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('workout');
  
  // Load saved data from iPhone local storage
  const [streak, setStreak] = useState(() => parseInt(localStorage.getItem('vinay_streak')) || 0);
  const [lastDate, setLastDate] = useState(() => localStorage.getItem('vinay_date') || null);
  const [weights, setWeights] = useState(() => JSON.parse(localStorage.getItem('vinay_weights')) || []);
  const [weightInput, setWeightInput] = useState('');
  
  const todayDate = new Date().toDateString();

  // Save data whenever it changes
  useEffect(() => {
    localStorage.setItem('vinay_streak', streak);
    localStorage.setItem('vinay_date', lastDate);
    localStorage.setItem('vinay_weights', JSON.stringify(weights));
  }, [streak, lastDate, weights]);

  const handleComplete = () => {
    if (lastDate !== todayDate) {
      setStreak(s => s + 1);
      setLastDate(todayDate);
      alert("Great job Vinay! Workout logged and streak increased! 🔥");
    } else {
      alert("You already logged activity for today. Go rest!");
    }
  };

  const handleSkip = () => {
    if (lastDate !== todayDate) {
      setLastDate(todayDate);
      alert("Rest day logged. Your streak is protected! 🛡️");
    } else {
      alert("Activity already logged today.");
    }
  };

  const logWeight = () => {
    const val = parseFloat(weightInput);
    if (!val) return;
    const newEntry = { id: Date.now(), date: new Date().toLocaleDateString(), weight: val };
    setWeights([newEntry, ...weights]);
    setWeightInput('');
  };

  return (
    <>
      <div className="app-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 className="header-title">Vinay's Plan</h1>
            <div className="header-subtitle">Phase 1: 3-Month Cut</div>
          </div>
          <div style={{ background: 'var(--orange)', color: 'white', padding: '6px 14px', borderRadius: '20px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Flame size={18} /> {streak}
          </div>
        </div>

        {/* WORKOUT TAB */}
        {activeTab === 'workout' && (
          <WorkoutView onComplete={handleComplete} onSkip={handleSkip} />
        )}
        
        {/* WEIGHT TAB */}
        {activeTab === 'weight' && (
           <div className="animate-fade card">
             <h2 style={{ margin: '0 0 4px 0' }}>Weight Tracker</h2>
             <p style={{ color: 'var(--text-sub)', fontSize: '15px', margin: '0 0 20px 0' }}>Start: 93 kg | Goal: 81-85 kg</p>
             
             <div style={{ display: 'flex', gap: '10px' }}>
               <input 
                 type="number" 
                 className="input-field" 
                 placeholder="Enter today's weight..." 
                 value={weightInput}
                 onChange={(e) => setWeightInput(e.target.value)}
                 style={{ margin: 0 }}
               />
               <button className="btn" onClick={logWeight} style={{ width: 'auto', margin: 0, padding: '0 20px' }}>
                 <Plus size={20}/> Add
               </button>
             </div>

             <div style={{ marginTop: '24px' }}>
               {weights.length === 0 ? (
                 <p style={{ textAlign: 'center', color: 'var(--text-sub)' }}>No data logged yet.</p>
               ) : (
                 weights.map((w) => (
                   <div key={w.id} className="exercise-row" style={{ display: 'flex', justifyContent: 'space-between' }}>
                     <span style={{ color: 'var(--text-sub)' }}>{w.date}</span>
                     <span style={{ fontWeight: '600', fontSize: '17px' }}>{w.weight} kg</span>
                   </div>
                 ))
               )}
             </div>
           </div>
        )}
      </div>

      {/* APPLE-STYLE BOTTOM NAVIGATION */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-around',
        padding: '12px 0 32px 0'
      }}>
        <div onClick={() => setActiveTab('workout')} style={{ color: activeTab === 'workout' ? 'var(--blue)' : 'var(--text-sub)', textAlign: 'center', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Activity size={24} />
          <div style={{ fontSize: '11px', fontWeight: '600', marginTop: '4px' }}>Workout</div>
        </div>
        <div onClick={() => setActiveTab('weight')} style={{ color: activeTab === 'weight' ? 'var(--blue)' : 'var(--text-sub)', textAlign: 'center', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Scale size={24} />
          <div style={{ fontSize: '11px', fontWeight: '600', marginTop: '4px' }}>Progress</div>
        </div>
      </div>
    </>
  );
}