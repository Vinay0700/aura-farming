import { useState } from 'react';
import { weeklyPlan } from '../data/workoutPlan';
import { CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function WorkoutView({ onComplete, onSkip }) {
  const today = new Date().getDay();
  const plan = weeklyPlan[today];
  const [activeTip, setActiveTip] = useState(null);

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

          {plan.exercises.map((ex, index) => (
            <div key={index} className="exercise-row">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: '600', fontSize: '17px' }}>{ex.name}</span>
                <span style={{ color: 'var(--text-sub)', fontWeight: '500' }}>{ex.sets}</span>
              </div>
              <button 
                onClick={() => setActiveTip(activeTip === index ? null : index)}
                style={{ background: 'none', border: 'none', color: 'var(--blue)', padding: '8px 0 0 0', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px', fontWeight: '500' }}>
                {activeTip === index ? <><ChevronUp size={16}/> Hide Tips</> : <><ChevronDown size={16}/> Show Tips</>}
              </button>
              
              {activeTip === index && (
                <div className="animate-fade" style={{ background: 'var(--bg-color)', padding: '14px', borderRadius: '10px', marginTop: '12px', fontSize: '14px', color: 'var(--text-main)', lineHeight: '1.4' }}>
                  <strong>Focus:</strong> {ex.tips}
                </div>
              )}
            </div>
          ))}
        </div>

        <button className="btn btn-done" onClick={onComplete} style={{ marginTop: '24px' }}>
          <CheckCircle size={20} /> Mark as Complete
        </button>
        <button className="btn btn-skip" onClick={onSkip}>
          Rest / Skip Today
        </button>
      </div>
    </div>
  );
}