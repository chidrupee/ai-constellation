import React, { useState, useMemo, useRef } from 'react';
import {
  Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, TableSortLabel, Typography, Tooltip, IconButton, Chip,
  InputBase, Collapse,
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import FilterListOffIcon from '@mui/icons-material/FilterListOff';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { exportToExcel } from '../utils/exportUtils';

const bg = (isDark) => (isDark ? '#1e1e1e' : '#ffffff');
const border = (isDark) => (isDark ? '#2a2a2a' : '#e8e7e2');
const textPrimary = (isDark) => (isDark ? '#ffffff' : '#1a1a1a');
const textSecondary = (isDark) => (isDark ? '#9ca3af' : '#6b7280');
const rowHover = (isDark) => (isDark ? 'rgba(255,255,255,0.04)' : 'rgba(26,95,168,0.05)');
const selectedRow = (isDark) => (isDark ? 'rgba(26,95,168,0.22)' : 'rgba(26,95,168,0.10)');

export default function DataTable({
  headers,
  rows,
  isDark,
  alternateBg = true,
  headerBg,
  headerColor,
  title,
  filename,
}) {
  const [order, setOrder] = useState('asc');
  const [orderBy, setOrderBy] = useState(null);
  const [filters, setFilters] = useState({});
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [hoveredRow, setHoveredRow] = useState(null);

  const defaultHeaderBg = isDark ? '#1a2d42' : '#e8f0fb';
  const defaultHeaderColor = isDark ? '#7eb8f7' : '#1a5fa8';

  const activeFiltersCount = Object.values(filters).filter(v => v && v.trim()).length;

  const handleRequestSort = (colIdx) => {
    const isAsc = orderBy === colIdx && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(colIdx);
  };

  const handleFilterChange = (colIdx, value) => {
    setFilters(prev => ({ ...prev, [colIdx]: value }));
  };

  const clearFilter = (colIdx) => {
    setFilters(prev => {
      const next = { ...prev };
      delete next[colIdx];
      return next;
    });
  };

  const clearAllFilters = () => {
    setFilters({});
  };

  const handleRowClick = (idx) => {
    setSelectedRows(prev => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const filteredAndSortedRows = useMemo(() => {
    let result = rows.map((row, originalIdx) => ({ row, originalIdx }));

    // Apply filters
    Object.keys(filters).forEach(colIdx => {
      const filterVal = filters[colIdx]?.toLowerCase().trim();
      if (filterVal) {
        result = result.filter(({ row }) => {
          const cellVal = String(row[colIdx] ?? '').toLowerCase();
          return cellVal.includes(filterVal);
        });
      }
    });

    // Apply sorting
    if (orderBy !== null) {
      result.sort((a, b) => {
        let valA = a.row[orderBy];
        let valB = b.row[orderBy];
        const numA = Number(String(valA).replace(/[^0-9.-]+/g, ''));
        const numB = Number(String(valB).replace(/[^0-9.-]+/g, ''));
        if (!isNaN(numA) && !isNaN(numB) && String(valA).match(/\d/) && String(valB).match(/\d/)) {
          valA = numA; valB = numB;
        } else {
          valA = String(valA).toLowerCase(); valB = String(valB).toLowerCase();
        }
        if (valA < valB) return order === 'asc' ? -1 : 1;
        if (valA > valB) return order === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [rows, order, orderBy, filters]);

  const handleDownload = async () => {
    await exportToExcel(headers, filteredAndSortedRows.map(r => r.row), filename || title || 'table-data');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0, width: '100%', borderRadius: '10px', overflow: 'hidden', border: `1px solid ${border(isDark)}` }}>
      {/* Toolbar */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: '10px',
          py: '6px',
          backgroundColor: headerBg || defaultHeaderBg,
          borderBottom: `1px solid ${border(isDark)}`,
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {title && (
            <Typography sx={{ fontWeight: 700, fontSize: '11px', color: headerColor || defaultHeaderColor }}>
              {title}
            </Typography>
          )}
          <Typography sx={{ fontSize: '10px', color: textSecondary(isDark) }}>
            {filteredAndSortedRows.length} of {rows.length} rows
            {selectedRows.size > 0 && ` · ${selectedRows.size} selected`}
          </Typography>
          {activeFiltersCount > 0 && (
            <Chip
              label={`${activeFiltersCount} filter${activeFiltersCount > 1 ? 's' : ''}`}
              size="small"
              onDelete={clearAllFilters}
              sx={{
                height: '18px',
                fontSize: '10px',
                backgroundColor: isDark ? 'rgba(59,130,246,0.2)' : 'rgba(59,130,246,0.12)',
                color: isDark ? '#93c5fd' : '#1d4ed8',
                '& .MuiChip-deleteIcon': { fontSize: '12px', color: isDark ? '#93c5fd' : '#1d4ed8' },
              }}
            />
          )}
        </Box>
        <Box sx={{ display: 'flex', gap: '4px' }}>
          <Tooltip title={filterOpen ? 'Hide filters' : 'Show column filters'} placement="top">
            <IconButton
              size="small"
              onClick={() => setFilterOpen(p => !p)}
              sx={{
                padding: '4px',
                color: filterOpen || activeFiltersCount > 0 ? (isDark ? '#93c5fd' : '#1d4ed8') : (headerColor || defaultHeaderColor),
                backgroundColor: filterOpen ? (isDark ? 'rgba(59,130,246,0.15)' : 'rgba(59,130,246,0.08)') : 'transparent',
                borderRadius: '5px',
                '&:hover': { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)' },
              }}
            >
              {activeFiltersCount > 0 ? <FilterListOffIcon sx={{ fontSize: '15px' }} /> : <FilterListIcon sx={{ fontSize: '15px' }} />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Download as Excel" placement="top">
            <IconButton
              size="small"
              onClick={handleDownload}
              sx={{
                padding: '4px',
                color: headerColor || defaultHeaderColor,
                borderRadius: '5px',
                '&:hover': { backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)' },
              }}
            >
              <FileDownloadIcon sx={{ fontSize: '15px' }} />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* Filter Row */}
      <Collapse in={filterOpen}>
        <Box
          sx={{
            display: 'flex',
            backgroundColor: isDark ? '#1a2233' : '#f0f6ff',
            borderBottom: `1px solid ${border(isDark)}`,
            overflowX: 'auto',
          }}
        >
          {headers.map((h, i) => (
            <Box
              key={i}
              sx={{
                flex: '0 0 auto',
                minWidth: '100px',
                maxWidth: '200px',
                padding: '5px 8px',
                borderRight: i < headers.length - 1 ? `1px solid ${border(isDark)}` : 'none',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  backgroundColor: bg(isDark),
                  borderRadius: '5px',
                  border: `1px solid ${filters[i] ? (isDark ? '#3b82f6' : '#2563eb') : border(isDark)}`,
                  px: '6px',
                  py: '2px',
                  transition: 'border-color 0.15s ease',
                }}
              >
                <SearchIcon sx={{ fontSize: '11px', color: textSecondary(isDark), flexShrink: 0 }} />
                <InputBase
                  placeholder={`Filter ${h}...`}
                  value={filters[i] || ''}
                  onChange={e => handleFilterChange(i, e.target.value)}
                  sx={{
                    fontSize: '11px',
                    color: textPrimary(isDark),
                    flex: 1,
                    minWidth: 0,
                    '& input::placeholder': { color: textSecondary(isDark), opacity: 1 },
                  }}
                />
                {filters[i] && (
                  <IconButton
                    size="small"
                    onClick={() => clearFilter(i)}
                    sx={{ padding: '1px', color: textSecondary(isDark) }}
                  >
                    <CloseIcon sx={{ fontSize: '10px' }} />
                  </IconButton>
                )}
              </Box>
            </Box>
          ))}
        </Box>
      </Collapse>

      {/* Table */}
      <TableContainer component={Paper} elevation={0} sx={{ backgroundColor: bg(isDark), overflowX: 'auto', borderRadius: 0 }}>
        <Table size="small" stickyHeader>
          <TableHead>
            <TableRow>
              {headers.map((h, i) => (
                <TableCell
                  key={i}
                  sx={{
                    fontWeight: 700,
                    fontSize: '11px',
                    color: headerColor || defaultHeaderColor,
                    padding: '8px 12px',
                    backgroundColor: headerBg || defaultHeaderBg,
                    borderBottom: `1px solid ${border(isDark)}`,
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    userSelect: 'none',
                    '&:hover': { backgroundColor: isDark ? '#1e3550' : '#dbeafe' },
                    transition: 'background-color 0.15s ease',
                  }}
                  onClick={() => handleRequestSort(i)}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>{h}</span>
                    {orderBy === i ? (
                      order === 'asc'
                        ? <ArrowUpwardIcon sx={{ fontSize: '11px' }} />
                        : <ArrowDownwardIcon sx={{ fontSize: '11px' }} />
                    ) : (
                      <Box sx={{ width: '11px', height: '11px', opacity: 0.3 }}>
                        <ArrowUpwardIcon sx={{ fontSize: '11px' }} />
                      </Box>
                    )}
                  </Box>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredAndSortedRows.map(({ row, originalIdx }, rIdx) => {
              const isSelected = selectedRows.has(originalIdx);
              const isHovered = hoveredRow === rIdx;
              return (
                <TableRow
                  key={rIdx}
                  onClick={() => handleRowClick(originalIdx)}
                  onMouseEnter={() => setHoveredRow(rIdx)}
                  onMouseLeave={() => setHoveredRow(null)}
                  sx={{
                    cursor: 'pointer',
                    backgroundColor: isSelected
                      ? selectedRow(isDark)
                      : isHovered
                        ? rowHover(isDark)
                        : alternateBg && rIdx % 2 === 0
                          ? (isDark ? 'rgba(26,95,168,0.06)' : 'rgba(26,95,168,0.03)')
                          : bg(isDark),
                    '&:last-child td': { border: 0 },
                    transition: 'background-color 0.12s ease',
                    ...(isSelected && {
                      outline: `2px solid ${isDark ? '#3b82f6' : '#2563eb'}`,
                      outlineOffset: '-2px',
                    }),
                  }}
                >
                  {row.map((cell, cIdx) => (
                    <TableCell
                      key={cIdx}
                      sx={{
                        fontSize: '12px',
                        padding: '7px 12px',
                        color: textPrimary(isDark),
                        borderBottom: `1px solid ${border(isDark)}`,
                        whiteSpace: 'nowrap',
                        fontWeight: isSelected ? 600 : 400,
                      }}
                    >
                      {cell}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })}
            {filteredAndSortedRows.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={headers.length}
                  align="center"
                  sx={{ py: 3, color: textSecondary(isDark), fontSize: '12px' }}
                >
                  No rows match the current filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
