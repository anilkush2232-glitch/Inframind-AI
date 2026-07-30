import { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bot,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  Cpu,
  Database,
  FileBarChart,
  HardDrive,
  LayoutDashboard,
  MemoryStick,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Upload,
  Zap,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import './App.css';

type Page =
  | 'command'
  | 'data'
  | 'forecast'
  | 'risk'
  | 'advisor'
  | 'reports';

type Resource = 'CPU' | 'Memory' | 'Storage';

interface SystemData {
  id: string;
  name: string;
  environment: string;
  cpu: number;
  memory: number;
  storage: number;
  forecastCpu: number;
  forecastMemory: number;
  forecastStorage: number;
  cost: number;
  risk: 'Critical' | 'High' | 'Medium' | 'Low';
}

const systems: SystemData[] = [
  {
    id: 'SYS-001',
    name: 'Web Server',
    environment: 'Production',
    cpu: 64,
    memory: 61,
    storage: 58,
    forecastCpu: 72,
    forecastMemory: 68,
    forecastStorage: 65,
    cost: 78000,
    risk: 'Low',
  },
  {
    id: 'SYS-002',
    name: 'Database Server',
    environment: 'Production',
    cpu: 82,
    memory: 71,
    storage: 68,
    forecastCpu: 94,
    forecastMemory: 79,
    forecastStorage: 76,
    cost: 148000,
    risk: 'Critical',
  },
  {
    id: 'SYS-003',
    name: 'API Server',
    environment: 'Production',
    cpu: 61,
    memory: 66,
    storage: 89,
    forecastCpu: 69,
    forecastMemory: 72,
    forecastStorage: 97,
    cost: 102000,
    risk: 'Critical',
  },
  {
    id: 'SYS-004',
    name: 'Analytics Server',
    environment: 'Production',
    cpu: 67,
    memory: 76,
    storage: 64,
    forecastCpu: 74,
    forecastMemory: 88,
    forecastStorage: 70,
    cost: 126000,
    risk: 'High',
  },
  {
    id: 'SYS-005',
    name: 'Backup Server',
    environment: 'Production',
    cpu: 21,
    memory: 29,
    storage: 43,
    forecastCpu: 24,
    forecastMemory: 31,
    forecastStorage: 48,
    cost: 92000,
    risk: 'Low',
  },
  {
    id: 'SYS-006',
    name: 'Integration Server',
    environment: 'Production',
    cpu: 56,
    memory: 53,
    storage: 57,
    forecastCpu: 61,
    forecastMemory: 58,
    forecastStorage: 62,
    cost: 88000,
    risk: 'Medium',
  },
  {
    id: 'SYS-007',
    name: 'Application Server',
    environment: 'Production',
    cpu: 72,
    memory: 64,
    storage: 59,
    forecastCpu: 81,
    forecastMemory: 70,
    forecastStorage: 66,
    cost: 116000,
    risk: 'Medium',
  },
  {
    id: 'SYS-008',
    name: 'Batch Processing Server',
    environment: 'Production',
    cpu: 38,
    memory: 42,
    storage: 51,
    forecastCpu: 43,
    forecastMemory: 47,
    forecastStorage: 56,
    cost: 92000,
    risk: 'Low',
  },
];

const historicalForecast = [
  { month: 'Jan', actual: 52, forecast: null },
  { month: 'Feb', actual: 55, forecast: null },
  { month: 'Mar', actual: 59, forecast: null },
  { month: 'Apr', actual: 63, forecast: null },
  { month: 'May', actual: 68, forecast: null },
  { month: 'Jun', actual: 72, forecast: null },
  { month: 'Jul', actual: 82, forecast: 82 },
  { month: 'Aug', actual: null, forecast: 86 },
  { month: 'Sep', actual: null, forecast: 90 },
  { month: 'Oct', actual: null, forecast: 94 },
];

const fleetTrend = [
  { month: 'Jan', CPU: 48, Memory: 51, Storage: 52 },
  { month: 'Feb', CPU: 51, Memory: 53, Storage: 55 },
  { month: 'Mar', CPU: 54, Memory: 55, Storage: 58 },
  { month: 'Apr', CPU: 57, Memory: 58, Storage: 61 },
  { month: 'May', CPU: 59, Memory: 60, Storage: 64 },
  { month: 'Jun', CPU: 62, Memory: 62, Storage: 67 },
  { month: 'Jul', CPU: 65, Memory: 64, Storage: 70 },
  { month: 'Aug', CPU: 68, Memory: 66, Storage: 73 },
  { month: 'Sep', CPU: 71, Memory: 69, Storage: 77 },
  { month: 'Oct', CPU: 74, Memory: 72, Storage: 80 },
];

const costData = [
  { name: 'Compute', current: 410000, optimized: 305000 },
  { name: 'Memory', current: 192000, optimized: 156000 },
  { name: 'Storage', current: 160000, optimized: 132000 },
  { name: 'Other', current: 80000, optimized: 52000 },
];

const menu = [
  { id: 'command' as Page, label: 'Command Center', icon: LayoutDashboard },
  { id: 'data' as Page, label: 'Data Hub', icon: Database },
  { id: 'forecast' as Page, label: 'Capacity Forecast', icon: TrendingUp },
  { id: 'risk' as Page, label: 'Risk & Optimization', icon: ShieldCheck },
  { id: 'advisor' as Page, label: 'Grok AI Advisor', icon: Bot },
  { id: 'reports' as Page, label: 'Reports', icon: FileBarChart },
];

function RiskBadge({ risk }: { risk: string }) {
  return <span className={`risk-badge ${risk.toLowerCase()}`}>{risk}</span>;
}

function KPI({
  icon: Icon,
  label,
  value,
  sub,
  tone = 'blue',
}: {
  icon: any;
  label: string;
  value: string;
  sub: string;
  tone?: string;
}) {
  return (
    <div className="kpi-card">
      <div className={`kpi-icon ${tone}`}>
        <Icon size={20} />
      </div>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-sub">{sub}</div>
    </div>
  );
}

function CommandCenter({ navigate }: { navigate: (p: Page) => void }) {
  const [resource, setResource] = useState<Resource>('CPU');

  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">EXECUTIVE OVERVIEW</div>
          <h1>Infrastructure Command Center</h1>
          <p>Predict capacity. Prevent shortages. Optimize infrastructure spend.</p>
        </div>
        <button className="primary-btn" onClick={() => navigate('advisor')}>
          <Sparkles size={16} />
          Ask Grok Agent
        </button>
      </div>

      <div className="kpi-grid">
        <KPI
          icon={BrainCircuit}
          label="Forecast Accuracy"
          value="91.4%"
          sub="↑ 11.4% above target"
        />
        <KPI
          icon={CircleDollarSign}
          label="Potential Cost Savings"
          value="23.4%"
          sub="₹197K monthly opportunity"
          tone="green"
        />
        <KPI
          icon={AlertTriangle}
          label="Capacity Risks"
          value="3"
          sub="2 critical · 1 high"
          tone="red"
        />
        <KPI
          icon={ShieldCheck}
          label="Data Quality"
          value="96%"
          sub="8,640 records validated"
          tone="purple"
        />
      </div>

      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <div className="panel-head">
            <div>
              <h2>Infrastructure Utilization & Forecast</h2>
              <p>Fleet-wide historical utilization with projected demand</p>
            </div>
            <div className="tabs">
              {(['CPU', 'Memory', 'Storage'] as Resource[]).map((r) => (
                <button
                  key={r}
                  className={resource === r ? 'tab active' : 'tab'}
                  onClick={() => setResource(r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={290}>
              <AreaChart data={fleetTrend}>
                <defs>
                  <linearGradient id="utilFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7edf5" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis domain={[0, 100]} tickLine={false} axisLine={false} unit="%" />
                <Tooltip />
                <ReferenceLine
                  y={85}
                  stroke="#ef4444"
                  strokeDasharray="6 5"
                  label={{ value: 'Safe Threshold 85%', fill: '#ef4444', fontSize: 11 }}
                />
                <Area
                  type="monotone"
                  dataKey={resource}
                  stroke="#2563eb"
                  strokeWidth={3}
                  fill="url(#utilFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="panel ai-summary">
          <div className="agent-title">
            <div className="agent-icon">
              <Sparkles size={18} />
            </div>
            <div>
              <h2>AI Executive Summary</h2>
              <span className="live-dot">GROK READY</span>
            </div>
          </div>

          <p className="summary-text">
            <strong>3 capacity risks</strong> require attention. SYS-002 is projected
            to exceed its safe CPU threshold within approximately <strong>37 days</strong>.
            SYS-005 is significantly over-provisioned and presents the largest immediate
            optimization opportunity.
          </p>

          <div className="summary-stat">
            <span>Potential monthly savings</span>
            <strong>₹197,000</strong>
          </div>

          <div className="summary-stat">
            <span>Projected cost reduction</span>
            <strong className="positive">23.4%</strong>
          </div>

          <button className="wide-btn" onClick={() => navigate('risk')}>
            View AI Recommendations <ChevronRight size={16} />
          </button>
        </section>
      </div>

      <section className="panel">
        <div className="panel-head">
          <div>
            <h2>Top Infrastructure Risks</h2>
            <p>Prioritized using utilization trend and forecasted capacity</p>
          </div>
          <button className="text-btn" onClick={() => navigate('risk')}>
            View all risks <ChevronRight size={15} />
          </button>
        </div>

        <div className="risk-row">
          <div className="resource-icon cpu"><Cpu size={19} /></div>
          <div className="risk-main">
            <strong>SYS-002</strong>
            <span>Database Server</span>
          </div>
          <div className="metric-cell"><span>Resource</span><strong>CPU</strong></div>
          <div className="metric-cell"><span>Current</span><strong>82%</strong></div>
          <div className="metric-cell"><span>90D Forecast</span><strong>94%</strong></div>
          <RiskBadge risk="Critical" />
          <div className="risk-action">Scale compute +20%</div>
        </div>

        <div className="risk-row">
          <div className="resource-icon storage"><HardDrive size={19} /></div>
          <div className="risk-main">
            <strong>SYS-003</strong>
            <span>API Server</span>
          </div>
          <div className="metric-cell"><span>Resource</span><strong>Storage</strong></div>
          <div className="metric-cell"><span>Current</span><strong>89%</strong></div>
          <div className="metric-cell"><span>90D Forecast</span><strong>97%</strong></div>
          <RiskBadge risk="Critical" />
          <div className="risk-action">Expand / archive storage</div>
        </div>

        <div className="risk-row">
          <div className="resource-icon memory"><MemoryStick size={19} /></div>
          <div className="risk-main">
            <strong>SYS-004</strong>
            <span>Analytics Server</span>
          </div>
          <div className="metric-cell"><span>Resource</span><strong>Memory</strong></div>
          <div className="metric-cell"><span>Current</span><strong>76%</strong></div>
          <div className="metric-cell"><span>90D Forecast</span><strong>88%</strong></div>
          <RiskBadge risk="High" />
          <div className="risk-action">Increase memory</div>
        </div>
      </section>
    </>
  );
}

function DataHub() {
  const [loaded, setLoaded] = useState(true);

  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">DATA FOUNDATION</div>
          <h1>Infrastructure Data Hub</h1>
          <p>Ingest, validate and prepare historical infrastructure telemetry.</p>
        </div>
      </div>

      <div className="data-grid">
        <section className="panel upload-panel">
          <div className="upload-icon"><Upload size={26} /></div>
          <h2>Upload Infrastructure Telemetry</h2>
          <p>Drag and drop historical monitoring data here</p>
          <div className="file-types">CSV &nbsp;•&nbsp; JSON</div>
          <input
            type="file"
            id="fileUpload"
            accept=".csv,.json"
            hidden
            onChange={() => setLoaded(true)}
          />
          <div className="upload-actions">
            <label htmlFor="fileUpload" className="primary-btn cursor">
              <Upload size={16} /> Upload Dataset
            </label>
            <button className="secondary-btn" onClick={() => setLoaded(true)}>
              Load Competition Demo Data
            </button>
          </div>
        </section>

        <section className="panel quality-panel">
          <div className="quality-ring">
            <strong>96</strong>
            <span>/100</span>
          </div>
          <h2>Data Quality Score</h2>
          <p>Excellent · Ready for forecasting</p>
          <div className="quality-list">
            <span><CheckCircle2 size={15} /> Schema completeness <strong>100%</strong></span>
            <span><CheckCircle2 size={15} /> Metric validity <strong>97%</strong></span>
            <span><CheckCircle2 size={15} /> Time continuity <strong>94%</strong></span>
          </div>
        </section>
      </div>

      {loaded && (
        <>
          <div className="mini-kpis">
            <div><Server size={19} /><span><strong>8</strong> Systems</span></div>
            <div><Activity size={19} /><span><strong>8,640</strong> Records</span></div>
            <div><TrendingUp size={19} /><span><strong>12</strong> Months History</span></div>
            <div><Cpu size={19} /><span><strong>3</strong> Resource Types</span></div>
          </div>

          <section className="panel">
            <div className="panel-head">
              <div>
                <h2>Data Processing Pipeline</h2>
                <p>Automated preprocessing for time-series forecasting</p>
              </div>
              <span className="ready-pill">READY FOR FORECASTING</span>
            </div>

            <div className="pipeline">
              {['Ingested', 'Validated', 'Cleaned', 'Normalized', 'Anomaly Detection', 'Ready'].map(
                (step, i) => (
                  <div className="pipeline-item" key={step}>
                    <div className="pipeline-circle"><CheckCircle2 size={17} /></div>
                    <span>{step}</span>
                    {i < 5 && <div className="pipeline-line" />}
                  </div>
                )
              )}
            </div>

            <div className="validation-grid">
              <div><CheckCircle2 /> Schema validated</div>
              <div><CheckCircle2 /> Missing values handled</div>
              <div><CheckCircle2 /> Time-series normalized</div>
              <div><AlertTriangle /> 17 anomalies detected</div>
              <div><ShieldCheck /> System identifiers anonymized</div>
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <div>
                <h2>Infrastructure Inventory</h2>
                <p>Anonymized infrastructure systems from the active dataset</p>
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>System</th>
                    <th>Server Type</th>
                    <th>Environment</th>
                    <th>CPU</th>
                    <th>Memory</th>
                    <th>Storage</th>
                    <th>Risk</th>
                  </tr>
                </thead>
                <tbody>
                  {systems.map((s) => (
                    <tr key={s.id}>
                      <td><strong>{s.id}</strong></td>
                      <td>{s.name}</td>
                      <td>{s.environment}</td>
                      <td>{s.cpu}%</td>
                      <td>{s.memory}%</td>
                      <td>{s.storage}%</td>
                      <td><RiskBadge risk={s.risk} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </>
  );
}

function CapacityForecast() {
  const [system, setSystem] = useState('SYS-002');
  const [resource, setResource] = useState<Resource>('CPU');
  const [horizon, setHorizon] = useState('90 Days');

  const selected = systems.find((s) => s.id === system) || systems[1];

  const current =
    resource === 'CPU'
      ? selected.cpu
      : resource === 'Memory'
        ? selected.memory
        : selected.storage;

  const final =
    resource === 'CPU'
      ? selected.forecastCpu
      : resource === 'Memory'
        ? selected.forecastMemory
        : selected.forecastStorage;

  const forecast30 = Math.round(current + (final - current) * 0.33);
  const forecast60 = Math.round(current + (final - current) * 0.66);

  const chartData = historicalForecast.map((d, index) => {
    const factor = final / 94;
    return {
      ...d,
      actual: d.actual === null ? null : Math.round(d.actual * (current / 82)),
      forecast:
        d.forecast === null
          ? null
          : Math.min(100, Math.round(d.forecast * factor)),
    };
  });

  const risk =
    final >= 90 ? 'Critical' : final >= 85 ? 'High' : final >= 75 ? 'Medium' : 'Low';

  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">PREDICTIVE INTELLIGENCE</div>
          <h1>AI Capacity Forecast</h1>
          <p>Forecast infrastructure demand before capacity becomes a problem.</p>
        </div>
      </div>

      <section className="panel filters">
        <label>
          System
          <select value={system} onChange={(e) => setSystem(e.target.value)}>
            {systems.map((s) => (
              <option value={s.id} key={s.id}>{s.id} — {s.name}</option>
            ))}
          </select>
        </label>

        <label>
          Resource
          <select value={resource} onChange={(e) => setResource(e.target.value as Resource)}>
            <option>CPU</option>
            <option>Memory</option>
            <option>Storage</option>
          </select>
        </label>

        <label>
          Forecast Horizon
          <select value={horizon} onChange={(e) => setHorizon(e.target.value)}>
            <option>30 Days</option>
            <option>60 Days</option>
            <option>90 Days</option>
          </select>
        </label>
      </section>

      <div className="forecast-stats">
        <div><span>Current Utilization</span><strong>{current}%</strong></div>
        <div><span>30-Day Forecast</span><strong>{forecast30}%</strong></div>
        <div><span>60-Day Forecast</span><strong>{forecast60}%</strong></div>
        <div className="danger-stat"><span>90-Day Forecast</span><strong>{final}%</strong></div>
      </div>

      <section className="panel">
        <div className="panel-head">
          <div>
            <h2>{selected.id} · {resource} Capacity Forecast</h2>
            <p>{selected.name} · {horizon} planning horizon</p>
          </div>
          <RiskBadge risk={risk} />
        </div>

        <ResponsiveContainer width="100%" height={340}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7edf5" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis domain={[0, 100]} unit="%" tickLine={false} axisLine={false} />
            <Tooltip />
            <Legend />
            <ReferenceLine
              y={85}
              stroke="#ef4444"
              strokeDasharray="7 5"
              label={{ value: 'Safe Capacity 85%', fill: '#ef4444', fontSize: 11 }}
            />
            <Line
              type="monotone"
              dataKey="actual"
              name="Historical Usage"
              stroke="#2563eb"
              strokeWidth={3}
              dot={{ r: 4 }}
              connectNulls={false}
            />
            <Line
              type="monotone"
              dataKey="forecast"
              name="AI Forecast"
              stroke="#8b5cf6"
              strokeWidth={3}
              strokeDasharray="7 5"
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </section>

      <div className="two-col">
        <section className="panel prediction-card">
          <div className="prediction-icon"><AlertTriangle size={21} /></div>
          <div>
            <div className="eyebrow red-text">CAPACITY RISK PREDICTION</div>
            <h2>{risk} {resource} Capacity Risk</h2>
            <p>
              {selected.id} is projected to reach <strong>{final}% {resource}</strong> utilization
              within the 90-day planning horizon.
              {final >= 85 && <> The safe operating threshold of 85% is expected to be breached.</>}
            </p>
            <div className="prediction-meta">
              <span>Confidence <strong>92%</strong></span>
              <span>Threshold <strong>85%</strong></span>
              <span>Priority <strong>{risk}</strong></span>
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="eyebrow">MODEL PERFORMANCE</div>
          <div className="accuracy-line">
            <div>
              <span>Forecast Accuracy</span>
              <strong>91.4%</strong>
            </div>
            <span className="target-pill">TARGET &gt; 80%</span>
          </div>
          <div className="model-metrics">
            <div><span>MAPE</span><strong>8.6%</strong></div>
            <div><span>MAE</span><strong>4.2%</strong></div>
            <div><span>RMSE</span><strong>5.8%</strong></div>
          </div>
          <p className="model-note">
            Forecast performance exceeds the competition success target of 80% accuracy.
          </p>
        </section>
      </div>
    </>
  );
}

function RiskOptimization() {
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">DECISION INTELLIGENCE</div>
          <h1>Infrastructure Risk & Optimization</h1>
          <p>Prioritize capacity risks while eliminating unnecessary infrastructure spend.</p>
        </div>
      </div>

      <div className="kpi-grid">
        <KPI icon={AlertTriangle} label="Critical Risks" value="2" sub="Immediate action required" tone="red" />
        <KPI icon={Activity} label="High Risks" value="1" sub="Plan remediation" />
        <KPI icon={Zap} label="Optimization Opportunities" value="3" sub="AI identified" tone="purple" />
        <KPI icon={CircleDollarSign} label="Potential Savings" value="23.4%" sub="₹197K / month" tone="green" />
      </div>

      <section className="panel">
        <div className="panel-head">
          <div>
            <h2>Capacity Risk Register</h2>
            <p>AI-prioritized infrastructure requiring action</p>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>System</th>
                <th>Resource</th>
                <th>Current</th>
                <th>90D Forecast</th>
                <th>Risk</th>
                <th>Recommended Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>SYS-002</strong><small>Database Server</small></td>
                <td>CPU</td><td>82%</td><td className="red-text">94%</td>
                <td><RiskBadge risk="Critical" /></td><td>Scale CPU capacity by 20%</td>
              </tr>
              <tr>
                <td><strong>SYS-003</strong><small>API Server</small></td>
                <td>Storage</td><td>89%</td><td className="red-text">97%</td>
                <td><RiskBadge risk="Critical" /></td><td>Expand or archive storage</td>
              </tr>
              <tr>
                <td><strong>SYS-004</strong><small>Analytics Server</small></td>
                <td>Memory</td><td>76%</td><td>88%</td>
                <td><RiskBadge risk="High" /></td><td>Increase memory allocation</td>
              </tr>
              <tr>
                <td><strong>SYS-005</strong><small>Backup Server</small></td>
                <td>CPU</td><td>21%</td><td>24%</td>
                <td><RiskBadge risk="Low" /></td><td>Right-size compute capacity</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="cost-grid">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h2>Cost Optimization</h2>
              <p>Current spend versus AI-optimized infrastructure</p>
            </div>
          </div>

          <div className="cost-summary">
            <div><span>Current Monthly Cost</span><strong>₹842,000</strong></div>
            <div><span>AI Optimized Cost</span><strong>₹645,000</strong></div>
            <div className="saving-box"><span>Monthly Savings</span><strong>₹197,000</strong></div>
          </div>

          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={costData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7edf5" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />
              <Legend />
              <Bar dataKey="current" name="Current Cost" fill="#94a3b8" radius={[5, 5, 0, 0]} />
              <Bar dataKey="optimized" name="AI Optimized" fill="#16a34a" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </section>

        <section className="panel savings-panel">
          <div className="saving-hero">
            <CircleDollarSign size={30} />
            <span>Projected Cost Reduction</span>
            <strong>23.4%</strong>
            <small>Exceeds 20% competition target</small>
          </div>

          <div className="recommendation">
            <div className="rec-top">
              <span className="priority high">HIGH IMPACT</span>
              <strong>₹18,400 / month</strong>
            </div>
            <h3>Right-size SYS-005 Compute</h3>
            <p>Average CPU utilization remains below 25%. Reduce allocation from 16 vCPU to 8 vCPU.</p>
            <div className="confidence">AI confidence: <strong>94%</strong></div>
          </div>

          <div className="recommendation">
            <div className="rec-top">
              <span className="priority medium">OPTIMIZE</span>
              <strong>₹12,800 / month</strong>
            </div>
            <h3>Archive Inactive Storage</h3>
            <p>Move low-access historical data to lower-cost storage while preserving operational headroom.</p>
            <div className="confidence">AI confidence: <strong>89%</strong></div>
          </div>
        </section>
      </div>
    </>
  );
}

const advisorResponses: Record<string, { title: string; body: string; stats?: string[] }> = {
  'Analyze my biggest capacity risk': {
    title: 'Critical Capacity Risk — SYS-002',
    body:
      'SYS-002 (Database Server) is the highest-priority capacity risk. CPU utilization is currently 82% and is projected to reach 94% within 90 days, crossing the 85% safe operating threshold in approximately 37 days. I recommend increasing compute capacity by approximately 20% before the threshold breach.',
    stats: ['Current CPU: 82%', '90D Forecast: 94%', 'Confidence: 92%'],
  },
  'Where can we reduce infrastructure cost?': {
    title: '₹197,000 Monthly Optimization Opportunity',
    body:
      'The strongest immediate opportunity is SYS-005, which is significantly over-provisioned at approximately 21% CPU utilization. Rightsizing compute, optimizing low-utilization capacity, and archiving inactive storage can reduce projected monthly infrastructure cost from ₹842,000 to ₹645,000 — a 23.4% reduction.',
    stats: ['Current: ₹842K', 'Optimized: ₹645K', 'Saving: 23.4%'],
  },
  'Which resource will hit capacity first?': {
    title: 'SYS-002 CPU Will Breach First',
    body:
      'Based on historical growth and current trajectory, SYS-002 CPU is expected to cross the 85% safe threshold first, in approximately 37 days. SYS-003 storage follows as the next critical constraint and is projected to reach 97% within the 90-day horizon.',
    stats: ['First: SYS-002 CPU', 'Threshold: 85%', 'ETA: ~37 days'],
  },
  'Generate a 90-day capacity plan': {
    title: '90-Day Capacity Action Plan',
    body:
      'Priority 1: scale SYS-002 CPU by 20%. Priority 2: expand or archive SYS-003 storage before utilization reaches critical levels. Priority 3: increase SYS-004 memory allocation. In parallel, right-size SYS-005 to offset expansion cost and preserve the projected 23.4% savings opportunity.',
    stats: ['3 capacity actions', '3 optimization actions', '23.4% savings'],
  },
  'Explain the SYS-002 recommendation': {
    title: 'Why Grok Recommends Scaling SYS-002',
    body:
      'SYS-002 shows sustained CPU growth across the historical observation window. Current utilization is already 82%, leaving only 3 percentage points before the safe threshold. The 90-day forecast reaches 94%. Scaling by approximately 20% creates operational headroom while reducing the likelihood of performance degradation.',
    stats: ['Risk: Critical', 'Confidence: 92%', 'Action: Scale +20%'],
  },
};

function GrokAdvisor() {
  const [messages, setMessages] = useState<
    { role: 'user' | 'agent'; title?: string; text: string; stats?: string[] }[]
  >([
    {
      role: 'agent',
      title: 'Grok Infrastructure Agent Online',
      text:
        'I can analyze utilization trends, forecast capacity, detect risk, evaluate cost impact and recommend infrastructure actions. Select an analysis below or ask me about your environment.',
    },
  ]);

  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);

  const ask = (question: string) => {
    if (!question.trim()) return;

    setMessages((m) => [...m, { role: 'user', text: question }]);
    setInput('');
    setThinking(true);

    setTimeout(() => {
      const match =
        advisorResponses[question] ||
        advisorResponses['Analyze my biggest capacity risk'];

      setMessages((m) => [
        ...m,
        {
          role: 'agent',
          title: match.title,
          text: match.body,
          stats: match.stats,
        },
      ]);
      setThinking(false);
    }, 900);
  };

  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">AGENTIC AI</div>
          <h1>Grok Infrastructure Agent</h1>
          <p>Agentic AI for infrastructure capacity decisions.</p>
        </div>
        <div className="agent-online"><span /> Agent Online</div>
      </div>

      <div className="advisor-layout">
        <section className="panel chat-panel">
          <div className="quick-prompts">
            {Object.keys(advisorResponses).map((q) => (
              <button key={q} onClick={() => ask(q)}>{q}</button>
            ))}
          </div>

          <div className="messages">
            {messages.map((m, i) => (
              <div className={`message ${m.role}`} key={i}>
                {m.role === 'agent' && (
                  <div className="message-avatar"><Bot size={18} /></div>
                )}
                <div className="message-body">
                  {m.title && <h3>{m.title}</h3>}
                  <p>{m.text}</p>
                  {m.stats && (
                    <div className="message-stats">
                      {m.stats.map((s) => <span key={s}>{s}</span>)}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {thinking && (
              <div className="message agent">
                <div className="message-avatar"><Bot size={18} /></div>
                <div className="thinking">
                  <span /><span /><span />
                  Grok is analyzing infrastructure...
                </div>
              </div>
            )}
          </div>

          <div className="chat-input">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && ask(input)}
              placeholder="Ask Grok about capacity, risks or cost optimization..."
            />
            <button onClick={() => ask(input)}><Sparkles size={17} /> Analyze</button>
          </div>
        </section>

        <aside className="panel agent-workflow">
          <div className="agent-title">
            <div className="agent-icon"><BrainCircuit size={18} /></div>
            <div>
              <h2>Agent Analysis</h2>
              <span className="live-dot">AUTONOMOUS WORKFLOW</span>
            </div>
          </div>

          {[
            ['Analyze Resource Usage', Activity],
            ['Forecast Capacity', TrendingUp],
            ['Detect Risk & Anomalies', AlertTriangle],
            ['Evaluate Cost Impact', CircleDollarSign],
            ['Generate Recommendation', Sparkles],
          ].map(([label, Icon]: any, i) => (
            <div className="workflow-step" key={label}>
              <div className="workflow-num">{i + 1}</div>
              <Icon size={18} />
              <span>{label}</span>
              <CheckCircle2 size={16} className="workflow-check" />
            </div>
          ))}

          <div className="architecture-note">
            <strong>Agentic Architecture</strong>
            <p>
              Grok receives structured outputs from forecasting, anomaly, risk and
              optimization tools before generating its decision.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}

function Reports() {
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">EXECUTIVE REPORTING</div>
          <h1>Capacity Planning Executive Report</h1>
          <p>Decision-ready infrastructure capacity and optimization summary.</p>
        </div>
        <button className="primary-btn" onClick={() => window.print()}>
          <FileBarChart size={16} /> Print / Save as PDF
        </button>
      </div>

      <div className="report-banner">
        <div>
          <span>Infrastructure Health</span>
          <strong>87%</strong>
        </div>
        <div>
          <span>Forecast Accuracy</span>
          <strong>91.4%</strong>
        </div>
        <div>
          <span>Critical Risks</span>
          <strong>3</strong>
        </div>
        <div>
          <span>Potential Savings</span>
          <strong>23.4%</strong>
        </div>
      </div>

      <div className="two-col">
        <section className="panel report-section">
          <div className="eyebrow">EXECUTIVE SUMMARY</div>
          <h2>Infrastructure capacity requires targeted action</h2>
          <p>
            Analysis of 12 months of CPU, memory and storage telemetry across eight
            anonymized systems identified three priority capacity risks and three
            optimization opportunities.
          </p>
          <p>
            SYS-002 represents the most immediate compute constraint, while SYS-005
            provides a strong rightsizing opportunity. The combined optimization plan
            demonstrates a projected <strong>23.4% infrastructure cost reduction</strong>.
          </p>
        </section>

        <section className="panel report-section">
          <div className="eyebrow red-text">TOP CAPACITY RISK</div>
          <h2>SYS-002 · Database Server</h2>
          <div className="report-risk-grid">
            <div><span>Current CPU</span><strong>82%</strong></div>
            <div><span>90D Forecast</span><strong>94%</strong></div>
            <div><span>Threshold</span><strong>85%</strong></div>
            <div><span>Confidence</span><strong>92%</strong></div>
          </div>
          <p><strong>Action:</strong> Increase compute capacity approximately 20% before the predicted threshold breach.</p>
        </section>
      </div>

      <section className="panel report-section">
        <div className="eyebrow">90-DAY CAPACITY OUTLOOK</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>System</th><th>Primary Concern</th><th>Current</th><th>Forecast</th><th>Risk</th><th>AI Action</th></tr>
            </thead>
            <tbody>
              <tr><td>SYS-002</td><td>CPU</td><td>82%</td><td>94%</td><td><RiskBadge risk="Critical" /></td><td>Scale +20%</td></tr>
              <tr><td>SYS-003</td><td>Storage</td><td>89%</td><td>97%</td><td><RiskBadge risk="Critical" /></td><td>Expand / archive</td></tr>
              <tr><td>SYS-004</td><td>Memory</td><td>76%</td><td>88%</td><td><RiskBadge risk="High" /></td><td>Increase memory</td></tr>
              <tr><td>SYS-005</td><td>Over-provisioning</td><td>21% CPU</td><td>24%</td><td><RiskBadge risk="Low" /></td><td>Right-size</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="panel final-recommendation">
        <Sparkles size={24} />
        <div>
          <div className="eyebrow">AI RECOMMENDATION</div>
          <h2>Balance targeted scaling with intelligent rightsizing</h2>
          <p>
            Scale resources where predicted demand creates reliability risk while
            reclaiming underutilized capacity elsewhere. This approach improves
            resilience while preserving the projected 23.4% cost optimization.
          </p>
        </div>
      </section>
    </>
  );
}

function App() {
  const [page, setPage] = useState<Page>('command');

  const pageTitle = useMemo(
    () => menu.find((item) => item.id === page)?.label || 'Command Center',
    [page]
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><BrainCircuit size={23} /></div>
          <div>
            <strong>InfraMind AI</strong>
            <span>AI Capacity Advisor</span>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav>
          {menu.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={page === id ? 'nav-item active' : 'nav-item'}
              onClick={() => setPage(id)}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-status">
          <div className="status-head">
            <span className="status-dot" />
            <strong>System Status</strong>
          </div>
          <span>All Systems Operational</span>
          <small>8 systems monitored</small>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="topbar-label">Infrastructure Intelligence Platform</span>
            <strong>{pageTitle}</strong>
          </div>

          <div className="topbar-right">
            <div className="top-metric">
              <ShieldCheck size={16} />
              <span>Data Quality</span>
              <strong>96%</strong>
            </div>
            <div className="divider" />
            <div className="updated">
              <span className="status-dot" />
              Last updated just now
            </div>
          </div>
        </header>

        <div className="content">
          {page === 'command' && <CommandCenter navigate={setPage} />}
          {page === 'data' && <DataHub />}
          {page === 'forecast' && <CapacityForecast />}
          {page === 'risk' && <RiskOptimization />}
          {page === 'advisor' && <GrokAdvisor />}
          {page === 'reports' && <Reports />}
        </div>
      </main>
    </div>
  );
}

export default App;