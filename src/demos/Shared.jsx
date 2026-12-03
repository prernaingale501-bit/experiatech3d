import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export function Tabs({ values, active, onChange, label }) {
  return <nav aria-label={label} className="demo-tabs">
    {values.map((value) => <button type="button" aria-pressed={active === value} key={value} onClick={() => onChange(value)}>{value}</button>)}
  </nav>;
}

export function Metrics({ items }) {
  return <dl className="demo-metrics">{items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function Chart({ data, name, unit = '' }) {
  if (!data.length) return <p className="demo-empty">Data will appear after the first run.</p>;
  return <div className="demo-chart">
    <ResponsiveContainer width="100%" height="100%" minWidth={1} minHeight={1} initialDimension={{ width: 400, height: 224 }}>
      <LineChart data={data} margin={{ top: 14, right: 20, bottom: 5, left: -8 }} accessibilityLayer>
        <CartesianGrid stroke="#253951" vertical={false} />
        <XAxis dataKey="label" tick={{ fill: '#b0c4df', fontSize: 11 }} minTickGap={12} />
        <YAxis tick={{ fill: '#b0c4df', fontSize: 11 }} unit={unit} />
        <Tooltip contentStyle={{ background: '#101c30', borderColor: '#3c5c7d' }} formatter={(value) => [`${value}${unit}`, name]} />
        <Line dataKey="value" name={name} type="monotone" stroke="#77e5ff" strokeWidth={2.5} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  </div>;
}
