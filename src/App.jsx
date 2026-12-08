import './App.css'

function App() {
  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <h2>◈ TRINETRA</h2>
          <p>Sense. Predict. Protect.</p>
        </div>

        <nav>
          <p className="nav-heading">MAIN MENU</p>

          <a href="#overview" className="active">
            ◫ Overview
          </a>

          <a href="#risk-map">◉ Live Risk Map</a>
          <a href="#sensors">⌁ Sensor Monitoring</a>
          <a href="#alerts">⚑ SOS Requests</a>
          <a href="#community">♧ Community Status</a>

          <p className="nav-heading">SYSTEM</p>
          <a href="#settings">⚙ Settings</a>
        </nav>

        <div className="sidebar-footer">
          <span className="status-dot"></span>
          System Online
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="topbar">
          <div>
            <h1>Response Dashboard</h1>
            <p>Disaster Intelligence & Monitoring Center</p>
          </div>

          <div className="admin-info">
            <span className="status-dot"></span>
            Monitoring Active
          </div>
        </header>

        {/* Overview */}
        <section id="overview">
          <div className="welcome">
            <h2>Situation Overview</h2>
            <p>
              Monitor risks, track alerts and stay informed.
            </p>
          </div>

          <div className="stats-grid">

            <div className="stat-card">
              <p>Critical Risk Zones</p>
              <h2>04</h2>
              <span>Requires immediate attention</span>
            </div>

            <div className="stat-card">
              <p>Active Alerts</p>
              <h2>12</h2>
              <span>Across monitored regions</span>
            </div>

            <div className="stat-card">
              <p>Pending SOS</p>
              <h2>08</h2>
              <span>Awaiting response</span>
            </div>

            <div className="stat-card">
              <p>Connected Sensors</p>
              <h2>126</h2>
              <span>Demo monitoring data</span>
            </div>

          </div>
        </section>

        {/* Risk Map */}
        <section id="risk-map" className="content-panel">
          <h2>Live Risk Monitoring</h2>
          <p>
            Overview of monitored disaster-risk regions.
          </p>

          <div className="map-placeholder">
            <span>◉</span>
            <h3>Risk Map Integration</h3>
            <p>Interactive geographical monitoring will be added here.</p>
          </div>
        </section>

        {/* Alerts */}
        <section id="alerts" className="content-panel">
          <h2>Recent Emergency Alerts</h2>

          <div className="alert-item">
            <span className="risk critical">CRITICAL</span>
            <div>
              <h3>High Flood Risk</h3>
              <p>Sample Alert — Demo Region A</p>
            </div>
          </div>

          <div className="alert-item">
            <span className="risk high">HIGH</span>
            <div>
              <h3>Rising Water Levels</h3>
              <p>Sample Alert — Demo Region B</p>
            </div>
          </div>

          <div className="alert-item">
            <span className="risk moderate">MODERATE</span>
            <div>
              <h3>Heavy Rainfall Warning</h3>
              <p>Sample Alert — Demo Region C</p>
            </div>
          </div>
        </section>

        {/* Sensors */}
        <section id="sensors" className="content-panel">
          <h2>Environmental Monitoring</h2>

          <div className="sensor-grid">
            <div className="sensor-card">
              <p>Rainfall</p>
              <h3>-- mm</h3>
              <span>Awaiting sensor integration</span>
            </div>

            <div className="sensor-card">
              <p>Water Level</p>
              <h3>-- m</h3>
              <span>Awaiting sensor integration</span>
            </div>

            <div className="sensor-card">
              <p>Temperature</p>
              <h3>-- °C</h3>
              <span>Awaiting sensor integration</span>
            </div>
          </div>
        </section>

      </main>
    </div>
  )
}

export default App