import { useState } from 'react';
import { weeklyPlan } from '../data/workoutplan';
import { CheckCircle, Circle, ChevronDown, ChevronUp } from 'lucide-react';

export default function WorkoutView({ onComplete, onSkip }) {
  const today = new Date().getDay();
  const plan = weeklyPlan[today];
  const [activeTip, setActiveTip] = useState(null);
  const [completedExercises, setCompletedExercises] = useState([]);

  const toggleExercise = (index) => {
    if (completedExercises.includes(index)) {
      setCompletedExercises(completedExercises.filter(i => i !== index));
    } else {
      setCompletedExercises([...completedExercises, index]);
    }
  };

  return (
    <div className="animate-fade">
      <div className="card">
        <h2 style={{ margin: '0 0 4px 0', fontSize: '24px', letterSpacing: '-0.5px' }}>{plan.title}</h2>
        <p style={{ color: 'var(--text-sub)', margin: 0, fontSize: '15px', lineHeight: '1.4' }}>{plan.desc}</p>
        
        <div style={{ marginTop: '24px' }}>
          {plan.exercises.length > 0 ? (
            <div style={{ background: 'var(--blue-light)', padding: '16px', borderRadius: '16px', marginBottom: '20px' }}>
              <strong style={{ color: 'var(--blue)', fontSize: '15px' }}>🔥 Warm-up (5 mins)</strong>
              <p style={{ fontSize: '14px', margin: '8px 0 0', lineHeight: '1.6', color: '#1a73e8' }}>
                • 5 mins light walk/jog on treadmill<br/>
                • 15 Arm Circles (forward & back)<br/>
                • 15 Bodyweight Squats
              </p>
            </div>
          ) : (
             <div style={{ textAlign: 'center', padding: '40px 10px', color: 'var(--text-sub)' }}>
               Enjoy your rest day. Drink water!
             </div>
          )}

          {plan.exercises.map((ex, index) => {
            const isChecked = completedExercises.includes(index);
            
            return (
            <div key={index} className="exercise-row" style={{ opacity: isChecked ? 0.5 : 1, transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)' }}>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div onClick={() => toggleExercise(index)} style={{ cursor: 'pointer', color: isChecked ? 'var(--green)' : '#d1d1d6', transition: 'color 0.2s' }}>
                  {isChecked ? <CheckCircle size={28} weight="fill" /> : <Circle size={28} />}
                </div>
                
                <div style={{ flex: 1, cursor: 'pointer' }} onClick={() => toggleExercise(index)}>
                  <div style={{ fontWeight: '600', fontSize: '17px', color: 'var(--text-main)', textDecoration: isChecked ? 'line-through' : 'none', letterSpacing: '-0.3px' }}>
                    {ex.name}
                  </div>
                  <div style={{ color: 'var(--text-sub)', fontWeight: '500', fontSize: '14px', marginTop: '2px' }}>
                    {ex.sets}
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => setActiveTip(activeTip === index ? null : index)}
                style={{ background: 'none', border: 'none', color: 'var(--blue)', padding: '10px 0 0 42px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px', fontWeight: '600' }}>
                {activeTip === index ? <><ChevronUp size={16}/> Hide Tips</> : <><ChevronDown size={16}/> Show Tips</>}
              </button>
              
              {activeTip === index && (
                <div className="animate-fade" style={{ background: '#f5f5f7', marginLeft: '42px', padding: '14px', borderRadius: '12px', marginTop: '12px', fontSize: '14px', color: 'var(--text-main)', lineHeight: '1.5' }}>
                  <strong style={{ color: 'var(--text-main)' }}>Focus:</strong> {ex.tips}
                </div>
              )}
            </div>
          )})}
        </div>

        <button className="btn btn-done" onClick={onComplete} style={{ marginTop: '32px' }}>
          Mark Day as Complete
        </button>
        <button className="btn btn-skip" onClick={onSkip}>
          Rest / Skip Today
        </button>
      </div>
    </div>
  );
}