import React, { useState, useMemo, useRef } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { Box } from '@mui/material';
import { getTheme } from './theme';
import Header from './components/Header';
import ConversationPanel from './components/ConversationPanel';
import VisualWorkspace from './components/VisualWorkspace';
import QuestionInput from './components/QuestionInput';
import { runNarrativeQuery } from './utils/api';
import { buildQuestionFromBackendResponse } from './utils/transformBackendResponse';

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

  const submitPrompt = async (prompt) => {
    const cleanedPrompt = prompt.trim();
    if (!cleanedPrompt) return;

    const jobId = `job-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    startLoadingSequence(cleanedPrompt);

    try {
      const backendResponse = await runNarrativeQuery(cleanedPrompt, jobId);
      const questionData = buildQuestionFromBackendResponse(cleanedPrompt, backendResponse, jobId);
      setMessages((prev) => [...prev, questionData]);
      setActiveQuestion(questionData);
    } catch (error) {
      const fallbackQuestion = buildQuestionFromBackendResponse(cleanedPrompt, {
        answer: `The backend could not answer this request. ${error.message}`,
        artifacts: {},
      }, jobId);
      setMessages((prev) => [...prev, fallbackQuestion]);
      setActiveQuestion(fallbackQuestion);
    } finally {
      stopLoadingSequence();
    }
  };

  const handleSendCustom = (text) => {
    submitPrompt(text);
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
