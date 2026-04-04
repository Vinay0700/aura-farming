import { useState } from 'react';
import { weeklyPlan } from '../data/workoutplan';
import { CheckCircle, Circle, ChevronDown, ChevronUp } from 'lucide-react';

export default function WorkoutView({ onComplete, onSkip }) {
  const today = new Date().getDay();
  const plan = weeklyPlan[today];
  const [activeTip, setActiveTip] = useState(null);
  
  // This state tracks which exercises have been checked off
  const [completedExercises, setCompletedExercises] = useState([]);

  const toggleExercise = (index) => {
    if (completedExercises.includes(index)) {
      setCompletedExercises(completedExercises.filter(i => i !== index)); // Uncheck
    } else {
      setCompletedExercises([...completedExercises, index]); // Check
    }
  };

  return (
    <div className="animate-fade">
      <div className="card">
        <h2 style={{ margin: 0 }}>{plan.title}</h2>
        <p style={{ color: 'var(--text-sub)', marginTop: '4px', fontSize: '15px' }}>{plan.desc}</p>
        
        <div style={{ marginTop: '24px' }}>
          {plan.exercises.length > 0 ? (
            <div style={{ background: '#E5F3FF', padding: '16px', borderRadius: '14px', marginBottom: '16px' }}>
              <strong style={{ color: 'var(--blue)' }}>🔥 Mandatory Warm-up (5 mins)</strong>
              <p style={{ fontSize: '14px', margin: '8px 0 0', lineHeight: '1.5' }}>
                • 1 min Jumping Jacks<br/>
                • 15 Slow Squats<br/>
                • 30s Arm Circles<br/>
                • 30s High Knees
              </p>
            </div>
          ) : (
             <div style={{ textAlign: 'center', padding: '30px 10px', color: 'var(--text-sub)' }}>
               Rest day. Drink water, eat clean, and recover!
             </div>
          )}

          {plan.exercises.map((ex, index) => {
            const isChecked = completedExercises.includes(index);
            
            return (
            <div key={index} className="exercise-row" style={{ opacity: isChecked ? 0.6 : 1, transition: 'all 0.3s' }}>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {/* The Checkbox Toggle */}
                <div onClick={() => toggleExercise(index)} style={{ cursor: 'pointer', color: isChecked ? 'var(--green)' : 'var(--text-sub)', display: 'flex', alignItems: 'center' }}>
                  {isChecked ? <CheckCircle size={28} /> : <Circle size={28} />}
                </div>
                
                {/* The Exercise Info */}
                <div style={{ flex: 1 }} onClick={() => toggleExercise(index)}>
                  <div style={{ fontWeight: '600', fontSize: '17px', textDecoration: isChecked ? 'line-through' : 'none' }}>
                    {ex.name}
                  </div>
                  <div style={{ color: 'var(--text-sub)', fontWeight: '500', fontSize: '14px' }}>
                    {ex.sets}
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => setActiveTip(activeTip === index ? null : index)}
                style={{ background: 'none', border: 'none', color: 'var(--blue)', padding: '8px 0 0 40px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px', fontWeight: '500' }}>
                {activeTip === index ? <><ChevronUp size={16}/> Hide Tips</> : <><ChevronDown size={16}/> Show Tips</>}
              </button>
              
              {activeTip === index && (
                <div className="animate-fade" style={{ background: 'var(--bg-color)', marginLeft: '40px', padding: '14px', borderRadius: '10px', marginTop: '12px', fontSize: '14px', color: 'var(--text-main)', lineHeight: '1.4' }}>
                  <strong>Focus:</strong> {ex.tips}
                </div>
              )}
            </div>
          )})}
        </div>

        <button className="btn btn-done" onClick={onComplete} style={{ marginTop: '24px' }}>
          <CheckCircle size={20} /> Mark Day as Complete
        </button>
        <button className="btn btn-skip" onClick={onSkip}>
          Rest / Skip Today
        </button>
      </div>
    </div>
  );
}