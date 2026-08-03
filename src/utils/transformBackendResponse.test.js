import test from 'node:test';
import assert from 'node:assert/strict';
import { buildQuestionFromBackendResponse } from './transformBackendResponse.js';

test('maps backend artifacts into a UI-friendly question object', () => {
  const prompt = 'Show revenue by region';
  const backendResponse = {
    answer: 'Revenue trends are rising.',
    artifacts: {
      dataframe: [
        { region: 'North', revenue: 12 },
        { region: 'South', revenue: 18 },
      ],
      notationsSQL: [{ Interpretation: 'Use the revenue metric', SQL: 'SELECT region, revenue FROM sales' }],
      next_questions: ['What about Europe?'],
      chart: '<div>chart</div>',
    },
  };

  const result = buildQuestionFromBackendResponse(prompt, backendResponse, 'job-123');

  assert.equal(result.id, 'job-123');
  assert.equal(result.prompt, prompt);
  assert.equal(result.narrative, 'Revenue trends are rising.');
  assert.equal(result.shortLabel, 'Show revenue by region');
  assert.equal(result.tableData.headers[0], 'region');
  assert.equal(result.tableData.rows[0][0], 'North');
  assert.equal(result.chartData[0].Q1, 12);
  assert.equal(result.structuredInsights[0].title, 'Narrative Summary');
  assert.match(result.sqlCode, /SELECT region, revenue FROM sales/);
});
