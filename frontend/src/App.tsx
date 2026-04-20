
import { MapDashboard } from './components/MapDashboard';
import { QueueMonitor } from './components/QueueMonitor';
import { Chatbot } from './components/Chatbot';
import { Zap } from 'lucide-react';

function App() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="brand">
          <Zap size={24} color="#60a5fa" />
          SmartVenue AI
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Status: <span style={{ color: 'var(--accent)' }}>Live</span></span>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 10px var(--accent-glow)' }}></div>
        </div>
      </nav>

      <main className="dashboard-content">
        <MapDashboard />
        <QueueMonitor />
      </main>

      <Chatbot />
    </div>
  );
}

export default App;
