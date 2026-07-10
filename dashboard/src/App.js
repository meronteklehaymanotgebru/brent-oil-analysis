import React, { useEffect, useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, ReferenceLine
} from 'recharts';
import axios from 'axios';
import './styles.css';

function App() {
  const [data, setData] = useState([]);
  const [events, setEvents] = useState([]);
  const [changePoint, setChangePoint] = useState({ date: '', before_mean: 0, after_mean: 0 });
  const [startDate, setStartDate] = useState('2010-01-01');
  const [endDate, setEndDate] = useState('2022-09-30');

  // Fetch price data
  useEffect(() => {
    axios.get(`http://localhost:5000/api/price?start=${startDate}&end=${endDate}`)
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, [startDate, endDate]);

  // Fetch events
  useEffect(() => {
    axios.get('http://localhost:5000/api/events')
      .then(res => setEvents(res.data))
      .catch(err => console.error(err));
  }, []);

  // Fetch change point
  useEffect(() => {
    axios.get('http://localhost:5000/api/change-point')
      .then(res => setChangePoint(res.data))
      .catch(err => console.error(err));
  }, []);

  // Compute KPIs
  const avgPrice = data.length ? (data.reduce((s, d) => s + d.Price, 0) / data.length).toFixed(2) : 0;
  const volatility = data.length ? (Math.sqrt(data.reduce((s, d, i) => {
    if (i === 0) return 0;
    const r = Math.log(d.Price / data[i - 1].Price);
    return s + r * r;
  }, 0) / (data.length - 1)) * 100).toFixed(2) : 0;

  return (
    <div className="dashboard">
      <header className="header">
        <h1>Brent Oil Price Analytics</h1>
        <p>Interactive dashboard for exploring how political & economic events affect oil prices</p>
      </header>

      {/* KPI Cards */}
      <div className="kpi-row">
        <div className="kpi-card">
          <h3>Average Price</h3>
          <p className="kpi-value">${avgPrice}</p>
          <span>USD/barrel</span>
        </div>
        <div className="kpi-card">
          <h3>Volatility (log returns)</h3>
          <p className="kpi-value">{volatility}%</p>
          <span>daily std</span>
        </div>
        <div className="kpi-card">
          <h3>Detected Change Point</h3>
          <p className="kpi-value">{changePoint.date}</p>
          <span>Mean: ${changePoint.before_mean} → ${changePoint.after_mean}</span>
        </div>
      </div>

      {/* Date Range Filter */}
      <div className="filter-bar">
        <label>Start Date:</label>
        <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
        <label>End Date:</label>
        <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
      </div>

      {/* Chart */}
      <div className="chart-container">
        {data.length === 0 ? (
          <p className="loading">Loading data…</p>
        ) : (
          <ResponsiveContainer width="100%" height={450}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="Date" tick={false} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Price" stroke="#1f77b4" dot={false} strokeWidth={2} />
              {changePoint.date && (
                <ReferenceLine x={changePoint.date} stroke="red" strokeDasharray="5 5" label={{ position: 'top', value: 'Change Point', fill: 'red', fontSize: 12 }} />
              )}
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Event Timeline */}
      <div className="events-section">
        <h2>Key Events (loaded from API)</h2>
        <ul className="event-list">
          {events.slice(0, 10).map((ev, i) => (
            <li key={i}>
              <strong>{ev.start_date}</strong> – {ev.event_description}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;