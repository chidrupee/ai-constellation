import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Paper, Tabs, Tab, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Card, CardContent,
} from '@mui/material';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import BarChartIcon from '@mui/icons-material/BarChart';
import TableChartIcon from '@mui/icons-material/TableChart';
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates';
import CodeIcon from '@mui/icons-material/Code';

const bg = (isDark) => (isDark ? '#1e1e1e' : '#ffffff');
const border = (isDark) => (isDark ? '#2a2a2a' : '#e8e7e2');
const textPrimary = (isDark) => (isDark ? '#ffffff' : '#1a1a1a');
const textSecondary = (isDark) => (isDark ? '#e0e0e0' : '#6b7280');
const subtleBg = (isDark) => (isDark ? '#252525' : '#f8f8f5');
const gridColor = (isDark) => (isDark ? '#2a2a2a' : '#f0f0ec');
const axisColor = (isDark) => (isDark ? '#a3a3a3' : '#9ca3af');
const tooltipStyle = (isDark) => ({
  backgroundColor: isDark ? '#2a2a2a' : '#ffffff',
  borderRadius: '8px',
  border: `1px solid ${isDark ? '#333' : '#e8e7e2'}`,
  boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
  color: isDark ? '#f0f0ec' : '#1a1a1a',
  fontSize: '13px',
});

const CHART_COLORS = ['#1e3a8a', '#c0392b', '#3b82f6', '#e55039', '#64748b'];

const TabIcon = ({ icon, label }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
    {icon}
    <span>{label}</span>
  </Box>
);

export default function VisualWorkspace({ activeQuestion, isDark }) {
  const [tabIndex, setTabIndex] = useState(0);

  // Reset to first tab when question changes
  useEffect(() => {
    setTabIndex(0);
  }, [activeQuestion?.id]);

  const tabSx = {
    fontWeight: 600,
    textTransform: 'none',
    fontSize: '12px',
    minHeight: '36px',
    padding: '6px 12px',
    color: textSecondary(isDark),
    '&.Mui-selected': { color: '#475569' },
  };

  const renderChart = () => {
    if (!activeQuestion) return null;

    if (activeQuestion.chartType === 'bar') {
      return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '14px' }}>
            {activeQuestion.shortLabel}
          </Typography>
          <Box
            sx={{
              width: '100%',
              height: 340,
              backgroundColor: bg(isDark),
              border: `1px solid ${border(isDark)}`,
              borderRadius: '10px',
              padding: '16px 12px 8px 4px',
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activeQuestion.chartData} margin={{ top: 8, right: 16, left: 8, bottom: 4 }}>
                <defs>
                  <linearGradient id="chartOmbre" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c0392b" />
                    <stop offset="100%" stopColor="#1e3a8a" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor(isDark)} vertical={false} />
                <XAxis dataKey="region" stroke={axisColor(isDark)} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke={axisColor(isDark)} fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle(isDark)} />
                <Legend wrapperStyle={{ paddingTop: '8px', fontSize: '12px', color: textSecondary(isDark) }} />
                {['Q1', 'Q2', 'Q3', 'Q4'].map((key, i) => (
                  <Bar key={key} dataKey={key} name={`${key} Revenue ($M)`} fill="url(#chartOmbre)" radius={[3, 3, 0, 0]} opacity={1 - (i * 0.15)} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </Box>
      );
    }

    if (activeQuestion.chartType === 'line') {
      return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '14px' }}>
            {activeQuestion.shortLabel}
          </Typography>
          <Box
            sx={{
              width: '100%',
              height: 340,
              backgroundColor: bg(isDark),
              border: `1px solid ${border(isDark)}`,
              borderRadius: '10px',
              padding: '16px 12px 8px 4px',
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activeQuestion.chartData} margin={{ top: 8, right: 16, left: 8, bottom: 4 }}>
                <defs>
                  <linearGradient id="chartOmbre" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#1e3a8a" />
                    <stop offset="100%" stopColor="#c0392b" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor(isDark)} vertical={false} />
                <XAxis dataKey="month" stroke={axisColor(isDark)} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke={axisColor(isDark)} fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle(isDark)} />
                <Legend wrapperStyle={{ paddingTop: '8px', fontSize: '12px', color: textSecondary(isDark) }} />
                <Line type="monotone" dataKey="Enterprise" stroke="url(#chartOmbre)" strokeWidth={3} dot={false} activeDot={{ r: 5 }} name="Enterprise (k)" />
                <Line type="monotone" dataKey="SMB" stroke="#c0392b" strokeWidth={2} dot={false} activeDot={{ r: 5 }} name="SMB (k)" opacity={0.7} />
                <Line type="monotone" dataKey="Consumer" stroke="#1e3a8a" strokeWidth={2} dot={false} activeDot={{ r: 5 }} name="Consumer (k)" opacity={0.6} />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        </Box>
      );
    }

    if (activeQuestion.chartType === 'heatmap') {
      const { yAxis, xAxis, matrix } = activeQuestion.chartData;
      const cellStyle = (score) => {
        const styles = [
          { bg: isDark ? 'rgba(16,185,129,0.15)' : '#ecfdf5', text: isDark ? '#6ee7b7' : '#065f46' },
          { bg: isDark ? 'rgba(251,146,60,0.15)' : '#fff7ed', text: isDark ? '#fb923c' : '#9a3412' },
          { bg: isDark ? 'rgba(239,68,68,0.15)' : '#fef2f2', text: isDark ? '#f87171' : '#991b1b' },
          { bg: isDark ? '#dc2626' : '#dc2626', text: '#ffffff' },
        ];
        return styles[score - 1] || styles[0];
      };

      return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '14px' }}>
            {activeQuestion.shortLabel}
          </Typography>
          <TableContainer
            sx={{ border: `1px solid ${border(isDark)}`, borderRadius: '10px', overflowX: 'auto', backgroundColor: bg(isDark) }}
          >
            <Table size="small">
              <TableHead sx={{ backgroundColor: subtleBg(isDark) }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, fontSize: '11px', color: textSecondary(isDark), minWidth: '130px', borderRight: `1px solid ${border(isDark)}`, borderBottom: `1px solid ${border(isDark)}` }}>
                    Segment
                  </TableCell>
                  {xAxis.map((label, i) => (
                    <TableCell key={i} align="center" sx={{ fontWeight: 700, fontSize: '11px', color: textSecondary(isDark), borderBottom: `1px solid ${border(isDark)}` }}>
                      {label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {yAxis.map((yLabel, yIdx) => (
                  <TableRow key={yIdx}>
                    <TableCell sx={{ fontWeight: 600, fontSize: '12px', color: textPrimary(isDark), borderRight: `1px solid ${border(isDark)}`, borderBottom: `1px solid ${border(isDark)}` }}>
                      {yLabel}
                    </TableCell>
                    {matrix[yIdx].map((cell, cIdx) => {
                      const s = cellStyle(cell.score);
                      return (
                        <TableCell key={cIdx} align="center" sx={{ padding: '6px', borderBottom: `1px solid ${border(isDark)}` }}>
                          <Box sx={{ backgroundColor: s.bg, color: s.text, padding: '6px 8px', borderRadius: '5px', display: 'flex', flexDirection: 'column', gap: '1px' }}>
                            <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '12px' }}>{cell.value}%</Typography>
                            <Typography variant="caption" sx={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.4px', opacity: 0.85 }}>{cell.risk}</Typography>
                          </Box>
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {/* Legend */}
          <Box sx={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {[
              { label: 'Low Risk', color: isDark ? 'rgba(16,185,129,0.15)' : '#ecfdf5', text: isDark ? '#6ee7b7' : '#065f46' },
              { label: 'Medium Risk', color: isDark ? 'rgba(251,146,60,0.15)' : '#fff7ed', text: isDark ? '#fb923c' : '#9a3412' },
              { label: 'High Risk', color: isDark ? 'rgba(239,68,68,0.15)' : '#fef2f2', text: isDark ? '#f87171' : '#991b1b' },
              { label: 'Critical Risk', color: '#dc2626', text: '#ffffff' },
            ].map((l) => (
              <Box key={l.label} sx={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Box sx={{ width: 10, height: 10, backgroundColor: l.color, borderRadius: '3px' }} />
                <Typography variant="caption" sx={{ fontWeight: 600, color: textSecondary(isDark), fontSize: '11px' }}>{l.label}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      );
    }
    return null;
  };

  const renderTable = () => {
    if (!activeQuestion?.tableData) return null;
    const { headers, rows } = activeQuestion.tableData;
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <Typography sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '13px' }}>
          Complete Data Table
        </Typography>
        <TableContainer
          component={Paper}
          sx={{ border: `1px solid ${border(isDark)}`, borderRadius: '10px', overflow: 'hidden', backgroundColor: bg(isDark) }}
        >
          <Table size="small">
            <TableHead sx={{ backgroundColor: isDark ? '#1a2d42' : '#e8f0fb' }}>
              <TableRow>
                {headers.map((h, i) => (
                  <TableCell key={i} sx={{ fontWeight: 700, fontSize: '11px', color: isDark ? '#7eb8f7' : '#1a5fa8', padding: '8px 12px', borderBottom: `1px solid ${border(isDark)}` }}>
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, rIdx) => (
                <TableRow
                  key={rIdx}
                  sx={{
                    '&:last-child td': { border: 0 },
                    backgroundColor: rIdx % 2 === 0
                      ? (isDark ? 'rgba(26,95,168,0.08)' : 'rgba(26,95,168,0.04)')
                      : bg(isDark),
                  }}
                >
                  {row.map((cell, cIdx) => (
                    <TableCell key={cIdx} sx={{ fontSize: '12px', padding: '8px 12px', color: textPrimary(isDark), borderBottom: `1px solid ${border(isDark)}` }}>
                      {cell}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    );
  };

  const renderInsights = () => {
    if (!activeQuestion?.structuredInsights) return null;
    const catColors = {
      'Critical Risk': { bg: isDark ? 'rgba(239,68,68,0.15)' : '#fef2f2', text: '#ef4444' },
      'Opportunity': { bg: isDark ? 'rgba(16,185,129,0.15)' : '#ecfdf5', text: '#10b981' },
      'Key Growth Driver': { bg: isDark ? 'rgba(26,58,92,0.3)' : '#eff6ff', text: '#1a3a5c' },
      'Observation': { bg: isDark ? 'rgba(107,45,94,0.2)' : '#f5f3ff', text: '#7c3aed' },
      'Next Step': { bg: isDark ? 'rgba(71,85,105,0.15)' : '#f8fafc', text: '#475569' },
    };
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '14px' }}>
          Analytical Insights
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {activeQuestion.structuredInsights.map((insight, idx) => {
            const c = catColors[insight.category] || { bg: isDark ? '#2a2a2a' : '#f5f5f0', text: '#475569' };
            return (
              <Box
                key={idx}
                sx={{
                  border: `1px solid ${border(isDark)}`,
                  borderRadius: '10px',
                  backgroundColor: bg(isDark),
                  padding: '14px 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Typography
                    variant="caption"
                    sx={{
                      backgroundColor: c.bg,
                      color: c.text,
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      fontSize: '10px',
                    }}
                  >
                    {insight.category}
                  </Typography>
                </Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '14px' }}>
                  {insight.title}
                </Typography>
                <Typography variant="body2" sx={{ color: textSecondary(isDark), lineHeight: 1.6, fontSize: '13px' }}>
                  {insight.description}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Box>
    );
  };

  const renderSql = () => {
    if (!activeQuestion?.sqlCode) return null;
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '14px' }}>
          Generated SQL
        </Typography>
        <Box
          sx={{
            backgroundColor: isDark ? '#141414' : '#111827',
            padding: '20px',
            borderRadius: '10px',
            overflowX: 'auto',
            boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.4)',
          }}
        >
          <pre style={{ margin: 0, fontFamily: "'Fira Code', monospace", fontSize: '13px', lineHeight: 1.65, color: '#e5e7eb' }}>
            <code>{activeQuestion.sqlCode}</code>
          </pre>
        </Box>
      </Box>
    );
  };

  return (
    <Box
      sx={{
        flex: 1,
        backgroundColor: bg(isDark),
        borderRadius: '12px',
        border: `1px solid ${border(isDark)}`,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Panel Header */}
      <Box
        sx={{
          padding: '12px 16px',
          borderBottom: `1px solid ${border(isDark)}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: subtleBg(isDark),
          flexShrink: 0,
        }}
      >
        <Typography
          variant="caption"
          sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '12px', letterSpacing: '0.3px' }}
        >
          Visuals Workspace
        </Typography>
        <Typography
          variant="caption"
          sx={{ color: textSecondary(isDark), fontSize: '11px' }}
        >
          Charts · Tables · Insights · SQL
        </Typography>
      </Box>

      {/* Content */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {!activeQuestion ? (
          <Box
            sx={{
              margin: 'auto',
              textAlign: 'center',
              padding: '28px 16px',
              maxWidth: '240px',
            }}
          >
            <Box
              sx={{
                width: '38px',
                height: '38px',
                borderRadius: '9px',
                backgroundColor: subtleBg(isDark),
                border: `1px solid ${border(isDark)}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px',
              }}
            >
              <BarChartIcon sx={{ color: textSecondary(isDark), fontSize: '18px' }} />
            </Box>
            <Typography sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '13px', marginBottom: '4px' }}>
              No chart selected
            </Typography>
            <Typography sx={{ color: textSecondary(isDark), fontSize: '12px', lineHeight: 1.55 }}>
              Submit a question to generate charts, tables, insights and SQL.
            </Typography>
          </Box>
        ) : (
          <>
            <Box sx={{ borderBottom: `1px solid ${border(isDark)}`, backgroundColor: bg(isDark), flexShrink: 0 }}>
              <Tabs
                value={tabIndex}
                onChange={(_, v) => setTabIndex(v)}
                TabIndicatorProps={{
                  style: {
                    background: 'linear-gradient(90deg, #334155, #475569)',
                    height: '2px',
                  },
                }}
                sx={{ paddingLeft: '6px', minHeight: '36px' }}
              >
                {[
                  { label: 'Charts', icon: <BarChartIcon sx={{ fontSize: '12px' }} /> },
                  { label: 'Tables', icon: <TableChartIcon sx={{ fontSize: '12px' }} /> },
                  { label: 'Insights', icon: <TipsAndUpdatesIcon sx={{ fontSize: '12px' }} /> },
                  { label: 'SQL', icon: <CodeIcon sx={{ fontSize: '12px' }} /> },
                ].map((t, i) => (
                  <Tab
                    key={t.label}
                    label={<TabIcon icon={t.icon} label={t.label} />}
                    sx={tabSx}
                  />
                ))}
              </Tabs>
            </Box>

            {/* Tab content */}
            <Box sx={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
              {tabIndex === 0 && renderChart()}
              {tabIndex === 1 && renderTable()}
              {tabIndex === 2 && renderInsights()}
              {tabIndex === 3 && renderSql()}
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
}
