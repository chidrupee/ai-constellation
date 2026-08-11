import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Tabs, Tab, Skeleton, IconButton, Tooltip,
} from '@mui/material';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip as ReTooltip, Legend, ResponsiveContainer,
} from 'recharts';
import BarChartIcon from '@mui/icons-material/BarChart';
import TableChartIcon from '@mui/icons-material/TableChart';
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates';
import CodeIcon from '@mui/icons-material/Code';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import DataTable from './DataTable';
import { exportToPDF } from '../utils/exportUtils';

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

const TabIcon = ({ icon, label }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
    {icon}
    <span>{label}</span>
  </Box>
);

// ─── Animated Section Wrapper ─────────────────────────────────────────────────
function AnimatedSection({ children, delay = 0 }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <Box
      sx={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 0.45s ease, transform 0.45s ease',
      }}
    >
      {children}
    </Box>
  );
}

// ─── Skeleton for workspace ───────────────────────────────────────────────────
function WorkspaceSkeleton({ isDark }) {
  const sk = (w, h) => (
    <Skeleton variant="rectangular" width={w} height={h}
      sx={{ borderRadius: '8px', backgroundColor: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)' }} />
  );
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '14px', p: '16px' }}>
      {sk('60%', 14)}
      {sk('100%', 260)}
      <Box sx={{ display: 'flex', gap: '10px' }}>
        {[1, 2, 3].map((i) => (
          <Box key={`ws-skel-${i}`}>{sk(`${[33, 40, 27][i - 1]}%`, 10)}</Box>
        ))}
      </Box>
    </Box>
  );
}

// ─── Chart Renderers ──────────────────────────────────────────────────────────
function ChartSection({ activeQuestion, isDark }) {
  if (!activeQuestion) return null;

  // ── Backend-generated chart HTML (from the Chart Agent) ────────────────────
  if (activeQuestion.chartHtml) {
    return (
      <AnimatedSection delay={0}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '14px' }}>
            {activeQuestion.shortLabel}
          </Typography>
          <Box
            sx={{
              width: '100%',
              height: 420,
              backgroundColor: bg(isDark),
              border: `1px solid ${border(isDark)}`,
              borderRadius: '10px',
              overflow: 'hidden',
            }}
          >
            <iframe
              title="Backend Chart"
              srcDoc={activeQuestion.chartHtml}
              sandbox="allow-scripts allow-same-origin"
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                borderRadius: '10px',
                backgroundColor: isDark ? '#1e1e1e' : '#ffffff',
              }}
            />
          </Box>
        </Box>
      </AnimatedSection>
    );
  }

  // ── Recharts fallback (when backend doesn't return chart HTML) ─────────────
  if (activeQuestion.chartType === 'bar') {
    return (
      <AnimatedSection delay={0}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '14px' }}>
            {activeQuestion.shortLabel}
          </Typography>
          <Box sx={{ width: '100%', height: 340, backgroundColor: bg(isDark), border: `1px solid ${border(isDark)}`, borderRadius: '10px', padding: '16px 12px 8px 4px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activeQuestion.chartData} margin={{ top: 8, right: 16, left: 8, bottom: 4 }}>
                <defs>
                  <linearGradient id="chartOmbreBar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c0392b" />
                    <stop offset="100%" stopColor="#1e3a8a" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor(isDark)} vertical={false} />
                <XAxis dataKey="region" stroke={axisColor(isDark)} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke={axisColor(isDark)} fontSize={11} tickLine={false} axisLine={false} />
                <ReTooltip contentStyle={tooltipStyle(isDark)} />
                <Legend wrapperStyle={{ paddingTop: '8px', fontSize: '12px', color: textSecondary(isDark) }} />
                {['Q1', 'Q2', 'Q3', 'Q4'].map((key, i) => (
                  <Bar key={key} dataKey={key} name={`${key} Revenue ($M)`} fill="url(#chartOmbreBar)" radius={[3, 3, 0, 0]} opacity={1 - i * 0.15} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </Box>
      </AnimatedSection>
    );
  }

  if (activeQuestion.chartType === 'line') {
    return (
      <AnimatedSection delay={0}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '14px' }}>
            {activeQuestion.shortLabel}
          </Typography>
          <Box sx={{ width: '100%', height: 340, backgroundColor: bg(isDark), border: `1px solid ${border(isDark)}`, borderRadius: '10px', padding: '16px 12px 8px 4px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activeQuestion.chartData} margin={{ top: 8, right: 16, left: 8, bottom: 4 }}>
                <defs>
                  <linearGradient id="chartOmbreLine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#1e3a8a" />
                    <stop offset="100%" stopColor="#c0392b" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor(isDark)} vertical={false} />
                <XAxis dataKey="month" stroke={axisColor(isDark)} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke={axisColor(isDark)} fontSize={11} tickLine={false} axisLine={false} />
                <ReTooltip contentStyle={tooltipStyle(isDark)} />
                <Legend wrapperStyle={{ paddingTop: '8px', fontSize: '12px', color: textSecondary(isDark) }} />
                <Line type="monotone" dataKey="Enterprise" stroke="url(#chartOmbreLine)" strokeWidth={3} dot={false} activeDot={{ r: 5 }} name="Enterprise (k)" />
                <Line type="monotone" dataKey="SMB" stroke="#c0392b" strokeWidth={2} dot={false} activeDot={{ r: 5 }} name="SMB (k)" opacity={0.7} />
                <Line type="monotone" dataKey="Consumer" stroke="#1e3a8a" strokeWidth={2} dot={false} activeDot={{ r: 5 }} name="Consumer (k)" opacity={0.6} />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        </Box>
      </AnimatedSection>
    );
  }

  if (activeQuestion.chartType === 'heatmap') {
    const { yAxis, xAxis, matrix } = activeQuestion.chartData;
    const cellStyle = (score) => {
      const styles = [
        { bg: isDark ? 'rgba(16,185,129,0.15)' : '#ecfdf5', text: isDark ? '#6ee7b7' : '#065f46' },
        { bg: isDark ? 'rgba(251,146,60,0.15)' : '#fff7ed', text: isDark ? '#fb923c' : '#9a3412' },
        { bg: isDark ? 'rgba(239,68,68,0.15)' : '#fef2f2', text: isDark ? '#f87171' : '#991b1b' },
        { bg: '#dc2626', text: '#ffffff' },
      ];
      return styles[score - 1] || styles[0];
    };
    return (
      <AnimatedSection delay={0}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '14px' }}>
            {activeQuestion.shortLabel}
          </Typography>
          <Box sx={{ overflowX: 'auto', border: `1px solid ${border(isDark)}`, borderRadius: '10px', backgroundColor: bg(isDark) }}>
            <table style={{ borderCollapse: 'collapse', width: '100%' }}>
              <thead>
                <tr style={{ backgroundColor: subtleBg(isDark) }}>
                  <th style={{ padding: '8px 12px', fontSize: '11px', fontWeight: 700, color: textSecondary(isDark), textAlign: 'left', borderBottom: `1px solid ${border(isDark)}`, minWidth: '130px' }}>Segment</th>
                  {xAxis.map((label, i) => (
                    <th key={i} style={{ padding: '8px 12px', fontSize: '11px', fontWeight: 700, color: textSecondary(isDark), textAlign: 'center', borderBottom: `1px solid ${border(isDark)}` }}>{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {yAxis.map((yLabel, yIdx) => (
                  <tr key={yIdx}>
                    <td style={{ padding: '8px 12px', fontSize: '12px', fontWeight: 600, color: textPrimary(isDark), borderBottom: `1px solid ${border(isDark)}`, borderRight: `1px solid ${border(isDark)}` }}>{yLabel}</td>
                    {matrix[yIdx].map((cell, cIdx) => {
                      const s = cellStyle(cell.score);
                      return (
                        <td key={cIdx} style={{ padding: '6px', textAlign: 'center', borderBottom: `1px solid ${border(isDark)}` }}>
                          <div style={{ backgroundColor: s.bg, color: s.text, padding: '6px 8px', borderRadius: '5px' }}>
                            <div style={{ fontWeight: 700, fontSize: '12px' }}>{cell.value}%</div>
                            <div style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.4px', opacity: 0.85 }}>{cell.risk}</div>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </Box>
          <Box sx={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {[
              { label: 'Low Risk', color: isDark ? 'rgba(16,185,129,0.15)' : '#ecfdf5', text: isDark ? '#6ee7b7' : '#065f46' },
              { label: 'Medium Risk', color: isDark ? 'rgba(251,146,60,0.15)' : '#fff7ed', text: isDark ? '#fb923c' : '#9a3412' },
              { label: 'High Risk', color: isDark ? 'rgba(239,68,68,0.15)' : '#fef2f2', text: isDark ? '#f87171' : '#991b1b' },
              { label: 'Critical Risk', color: '#dc2626', text: '#ffffff' },
            ].map(l => (
              <Box key={l.label} sx={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Box sx={{ width: 10, height: 10, backgroundColor: l.color, borderRadius: '3px' }} />
                <Typography variant="caption" sx={{ fontWeight: 600, color: textSecondary(isDark), fontSize: '11px' }}>{l.label}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </AnimatedSection>
    );
  }
  return null;
}

// ─── VisualWorkspace ──────────────────────────────────────────────────────────
export default function VisualWorkspace({ activeQuestion, isDark, isLoading }) {
  const [tabIndex, setTabIndex] = useState(0);
  const [sectionKey, setSectionKey] = useState(0);

  useEffect(() => {
    setTabIndex(0);
    setSectionKey(k => k + 1);
  }, [activeQuestion?.id]);

  const catColors = {
    'Critical Risk': { bg: isDark ? 'rgba(239,68,68,0.15)' : '#fef2f2', text: '#ef4444' },
    'Opportunity': { bg: isDark ? 'rgba(16,185,129,0.15)' : '#ecfdf5', text: '#10b981' },
    'Key Growth Driver': { bg: isDark ? 'rgba(26,58,92,0.3)' : '#eff6ff', text: '#1a3a5c' },
    'Key Trend': { bg: isDark ? 'rgba(59,130,246,0.15)' : '#eff6ff', text: '#1d4ed8' },
    'Retention Indicator': { bg: isDark ? 'rgba(16,185,129,0.1)' : '#ecfdf5', text: '#059669' },
    'Strategic Recommendation': { bg: isDark ? 'rgba(139,92,246,0.15)' : '#f5f3ff', text: '#7c3aed' },
    'Prescriptive Strategy': { bg: isDark ? 'rgba(139,92,246,0.15)' : '#f5f3ff', text: '#7c3aed' },
    'Observation': { bg: isDark ? 'rgba(107,45,94,0.2)' : '#f5f3ff', text: '#7c3aed' },
    'Next Step': { bg: isDark ? 'rgba(71,85,105,0.15)' : '#f8fafc', text: '#475569' },
    'Synthesized Insight': { bg: isDark ? 'rgba(71,85,105,0.15)' : '#f8fafc', text: '#475569' },
  };

  const tabSx = {
    fontWeight: 600, textTransform: 'none', fontSize: '12px',
    minHeight: '36px', padding: '6px 12px', color: textSecondary(isDark),
    '&.Mui-selected': { color: '#475569' },
  };

  const tabDefs = [
    { label: 'Charts', icon: <BarChartIcon sx={{ fontSize: '12px' }} /> },
    { label: 'Tables', icon: <TableChartIcon sx={{ fontSize: '12px' }} /> },
    { label: 'Insights', icon: <TipsAndUpdatesIcon sx={{ fontSize: '12px' }} /> },
    { label: 'SQL', icon: <CodeIcon sx={{ fontSize: '12px' }} /> },
  ];

  return (
    <Box sx={{ flex: 1, backgroundColor: bg(isDark), borderRadius: '12px', border: `1px solid ${border(isDark)}`, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header */}
      <Box sx={{ padding: '10px 16px', borderBottom: `1px solid ${border(isDark)}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: subtleBg(isDark), flexShrink: 0 }}>
        <Typography variant="caption" sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '12px', letterSpacing: '0.3px' }}>
          Visuals Workspace
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Typography variant="caption" sx={{ color: textSecondary(isDark), fontSize: '11px' }}>
            Charts · Tables · Insights · SQL
          </Typography>
          {activeQuestion && (
            <Tooltip title="Export full report to PDF" placement="left">
              <IconButton
                size="small"
                onClick={() => exportToPDF(activeQuestion)}
                sx={{
                  padding: '4px', borderRadius: '6px',
                  color: textSecondary(isDark),
                  '&:hover': { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)', color: '#c0392b' },
                }}
              >
                <PictureAsPdfIcon sx={{ fontSize: '15px' }} />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      </Box>

      {/* Content */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {isLoading ? (
          <WorkspaceSkeleton isDark={isDark} />
        ) : !activeQuestion ? (
          <Box sx={{ margin: 'auto', textAlign: 'center', padding: '28px 16px', maxWidth: '240px' }}>
            <Box sx={{ width: '38px', height: '38px', borderRadius: '9px', backgroundColor: subtleBg(isDark), border: `1px solid ${border(isDark)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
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
            {/* Tabs */}
            <Box sx={{ borderBottom: `1px solid ${border(isDark)}`, backgroundColor: bg(isDark), flexShrink: 0 }}>
              <Tabs
                value={tabIndex}
                onChange={(_, v) => setTabIndex(v)}
                sx={{
                  paddingLeft: '6px',
                  minHeight: '36px',
                  '& .MuiTabs-indicator': { background: 'linear-gradient(90deg, #334155, #475569)', height: '2px' },
                }}
              >
                {tabDefs.map((t) => (
                  <Tab key={t.label} label={<TabIcon icon={t.icon} label={t.label} />} sx={tabSx} />
                ))}
              </Tabs>
            </Box>

            {/* Tab Content */}
            <Box key={sectionKey} sx={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
              {/* Charts Tab */}
              {tabIndex === 0 && <ChartSection activeQuestion={activeQuestion} isDark={isDark} />}

              {/* Tables Tab */}
              {tabIndex === 1 && activeQuestion.tableData && (
                <AnimatedSection delay={0}>
                  <DataTable
                    headers={activeQuestion.tableData.headers}
                    rows={activeQuestion.tableData.rows}
                    isDark={isDark}
                    title="Complete Data Table"
                    filename={activeQuestion.shortLabel}
                  />
                </AnimatedSection>
              )}

              {/* Insights Tab */}
              {tabIndex === 2 && activeQuestion.structuredInsights && (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <AnimatedSection delay={0}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '14px', mb: '4px' }}>
                      Analytical Insights
                    </Typography>
                  </AnimatedSection>
                  {activeQuestion.structuredInsights.map((insight, idx) => {
                    const c = catColors[insight.category] || { bg: isDark ? '#2a2a2a' : '#f5f5f0', text: '#475569' };
                    return (
                      <AnimatedSection key={idx} delay={idx * 120}>
                        <Box sx={{ border: `1px solid ${border(isDark)}`, borderRadius: '10px', backgroundColor: bg(isDark), padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Typography variant="caption" sx={{ backgroundColor: c.bg, color: c.text, padding: '2px 8px', borderRadius: '4px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', fontSize: '10px' }}>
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
                      </AnimatedSection>
                    );
                  })}
                </Box>
              )}

              {/* SQL Tab */}
              {tabIndex === 3 && activeQuestion.sqlCode && (
                <AnimatedSection delay={0}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: textPrimary(isDark), fontSize: '14px' }}>
                      Generated SQL
                    </Typography>
                    <Box sx={{ backgroundColor: isDark ? '#141414' : '#111827', padding: '20px', borderRadius: '10px', overflowX: 'auto', boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.4)' }}>
                      <pre style={{ margin: 0, fontFamily: "'Fira Code', monospace", fontSize: '13px', lineHeight: 1.65, color: '#e5e7eb' }}>
                        <code>{activeQuestion.sqlCode}</code>
                      </pre>
                    </Box>
                  </Box>
                </AnimatedSection>
              )}
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
}
