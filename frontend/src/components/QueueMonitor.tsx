import React, { useEffect, useState } from 'react';
import { Activity } from 'lucide-react';

interface QueueStatus {
  facility_id: string;
  name: string;
  type: string;
  wait_time_minutes: number;
  trend: string;
  recommended: boolean;
}

export const QueueMonitor: React.FC = () => {
  const [queues, setQueues] = useState<QueueStatus[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a production app, use WebSocket/Firestore listener here
    const fetchQueues = async () => {
      try {
        const res = await fetch('https://smartvenue-api-160715832584.us-central1.run.app/api/v1/queues/status');
        const data = await res.json();
        setQueues(data);
      } catch (err) {
        console.error("Failed to fetch queues", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchQueues();
    const interval = setInterval(fetchQueues, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="queues-panel glass-panel">
      <div style={{ padding: '1rem', borderBottom: '1px solid var(--surface-border)' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity size={24} color="var(--primary)" /> Smart Queues
        </h2>
      </div>
      
      <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {loading ? (
          <p style={{ color: 'var(--text-muted)' }}>Analyzing sensors...</p>
        ) : (
          queues.map(q => {
             let urgencyClass = 'safe';
             if (q.wait_time_minutes > 15) urgencyClass = 'warning';
             if (q.wait_time_minutes > 30) urgencyClass = 'danger';

             return (
              <div key={q.facility_id} className="queue-card glass-panel" style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)' }}>
                <div className="queue-header">
                  <span className="queue-title">{q.name}</span>
                  <span className={`wait-time ${urgencyClass}`}>{q.wait_time_minutes}m</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                   <span>{q.type.toUpperCase()}</span>
                   <span>Trend: {q.trend}</span>
                </div>
                {q.recommended && (
                  <div style={{ marginTop: '0.5rem', color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 600 }}>
                    ✨ Recommended to visit now
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  );
};
