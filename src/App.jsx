import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { Box } from '@mui/material';
import { getTheme } from './theme';
import Header from './components/Header';
import ConversationPanel from './components/ConversationPanel';
import VisualWorkspace from './components/VisualWorkspace';
import QuestionInput from './components/QuestionInput';

const LOADING_STEPS = [
  'Parsing query intent...',
  'Retrieving from database...',
  'Running analytics engine...',
  'Generating narrative insights...',
  'Rendering charts and tables...',
  'Finalising response...',
];

export default function App() {
  const [mode, setMode] = useState('light');
  const [messages, setMessages] = useState([]);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [loadingPrompt, setLoadingPrompt] = useState('');
  const stepTimerRef = useRef(null);

  const theme = useMemo(() => getTheme(mode), [mode]);
  const toggleMode = () => setMode((prev) => (prev === 'light' ? 'dark' : 'light'));

  const handleNewChat = () => {
    setMessages([]);
    setActiveQuestion(null);
  };

  // Simulate streaming loading steps
  const startLoadingSequence = (prompt) => {
    setIsLoading(true);
    setLoadingPrompt(prompt);
    setLoadingStep(0);
    let step = 0;
    stepTimerRef.current = setInterval(() => {
      step += 1;
      if (step < LOADING_STEPS.length) {
        setLoadingStep(step);
      } else {
        clearInterval(stepTimerRef.current);
      }
    }, 600);
  };

  const stopLoadingSequence = () => {
    clearInterval(stepTimerRef.current);
    setIsLoading(false);
    setLoadingStep(0);
    setLoadingPrompt('');
  };

  const handleSelectQuestion = (questionData) => {
    startLoadingSequence(questionData.prompt);
    // Simulate network delay then reveal answer
    setTimeout(() => {
      stopLoadingSequence();
      setMessages((prev) => [...prev, questionData]);
      setActiveQuestion(questionData);
    }, LOADING_STEPS.length * 600 + 400);
  };

  const handleSendCustom = (text) => {
    const customQuestion = {
      id: 'custom-' + Date.now(),
      prompt: text,
      shortLabel: 'Custom Query',
      chartType: 'bar',
      chartData: [
        { region: 'Q1', Q1: 10, Q2: 12 },
        { region: 'Q2', Q1: 15, Q2: 18 },
        { region: 'Q3', Q1: 14, Q2: 20 },
      ],
      tableData: {
        headers: ['Metric', 'Value A', 'Value B'],
        rows: [
          ['Q1', '10', '12'],
          ['Q2', '15', '18'],
          ['Q3', '14', '20'],
        ],
      },
      showTableInChat: false,
      narrative: `Analyzing: "${text}". The underlying trend indicates positive growth potential across primary dimensions. Review the Visuals Workspace for the generated data structures and insights.`,
      structuredInsights: [
        {
          category: 'Synthesized Insight',
          title: 'Ad-hoc Inquiry',
          description: `You asked: "${text}". The system processed the NLP intent and mapped it to existing data dimensions.`,
        },
      ],
      sqlCode: `-- Auto-generated SQL\nSELECT * FROM enterprise_data_lake\nWHERE query_context LIKE '%${text.replace(/'/g, "''")}%'\nLIMIT 100;`,
    };

    startLoadingSequence(text);
    setTimeout(() => {
      stopLoadingSequence();
      setMessages((prev) => [...prev, customQuestion]);
      setActiveQuestion(customQuestion);
    }, LOADING_STEPS.length * 600 + 400);
  };

  const isDark = mode === 'dark';

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          height: '100vh',
          backgroundColor: isDark ? '#141414' : '#ffffff',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <Header onNewChat={handleNewChat} onToggleMode={toggleMode} isDark={isDark} />

        {/* Layout */}
        <Box
          sx={{
            display: 'flex',
            flex: 1,
            gap: '12px',
            padding: '0 12px 12px 12px',
            overflow: 'hidden',
            justifyContent: (activeQuestion || isLoading) ? 'flex-start' : 'center',
          }}
        >
          {/* Chat Feed + Input */}
          <Box
            sx={{
              width: (activeQuestion || isLoading) ? '42%' : '100%',
              maxWidth: (activeQuestion || isLoading) ? 'none' : '800px',
              minWidth: (activeQuestion || isLoading) ? '340px' : 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              overflow: 'hidden',
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <ConversationPanel
              messages={messages}
              isDark={isDark}
              onMessageClick={setActiveQuestion}
              isLoading={isLoading}
              loadingStep={loadingStep}
              loadingSteps={LOADING_STEPS}
              loadingPrompt={loadingPrompt}
            />
            <QuestionInput
              onSelectQuestion={handleSelectQuestion}
              onSendCustom={handleSendCustom}
              isDark={isDark}
              disabled={isLoading}
            />
          </Box>

          {/* Visual Workspace */}
          {(activeQuestion || isLoading) && (
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                animation: 'fadeIn 0.4s ease-out forwards',
              }}
            >
              <VisualWorkspace activeQuestion={activeQuestion} isDark={isDark} isLoading={isLoading} />
            </Box>
          )}
        </Box>
      </Box>
    </ThemeProvider>
  );
}
