import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, PointElement, CategoryScale, LinearScale, Title, Tooltip, Legend } from 'chart.js';

// Register ChartJS
ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

const Dashboard = () => {
  // Line Chart ka Sample Data
  const chartData = {
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
    datasets: [{
      label: 'Predictive Analysis Model 1',
      data: [35, 45, 40, 55, 60, 65, 75],
      backgroundColor: 'rgba(56, 189, 248, 0.2)',
      borderColor: '#38bdf8',
      borderWidth: 2,
    }]
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Chrono-Exis Advanced Dashboard</h1>
        <button style={{ padding: '0.75rem 1.5rem', background: '#38bdf8', color: '#0f172a', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Generate New Report</button>
      </div>
      <p>Analyze complex AI predictions and data visualizations across models.</p>

      {/* Graphs Area */}
      <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
        <div style={{ backgroundColor: '#1e293b', padding: '1.5rem', borderRadius: '8px', border: '1px solid #334155', height: '300px' }}>
          <h3>Model Accuracy Over Time</h3>
          <Line data={chartData} options={{ maintainAspectRatio: false }}/>
        </div>
        <div style={{ backgroundColor: '#1e293b', padding: '1.5rem', borderRadius: '8px', border: '1px solid #334155', height: '300px' }}>
          <h3>Training Data Volume Analysis</h3>
          <Line data={chartData} options={{ maintainAspectRatio: false }}/>
        </div>
      </div>

      {/* Complex Input Form Area (Optional for Data Input) */}
      <div style={{ marginTop: '2rem', backgroundColor: '#1e293b', padding: '1.5rem', borderRadius: '8px', border: '1px solid #334155' }}>
        <h3>Run Predictive Analysis</h3>
        <p>Enter data parameters below to run the AI prediction model.</p>
        {/* Simplified Form, you can add complex inputs */}
        <form style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <input type="text" placeholder="Parameter 1" style={{ padding: '0.75rem', background: '#0f172a', color: '#f8fafc', border: '1px solid #334155', borderRadius: '4px', flex: 1 }}/>
          <input type="number" placeholder="Parameter 2" style={{ padding: '0.75rem', background: '#0f172a', color: '#f8fafc', border: '1px solid #334155', borderRadius: '4px', flex: 1 }}/>
          <button type="submit" style={{ padding: '0.75rem 1.5rem', background: '#38bdf8', color: '#0f172a', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Run Analysis</button>
        </form>
      </div>
    </div>
  );
};

export default Dashboard;