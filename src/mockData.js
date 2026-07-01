export const mockQuestions = [
  {
    id: 'q1',
    prompt: 'What is the quarterly revenue performance by region in 2025?',
    shortLabel: 'Q1 Revenue by Region',
    chartType: 'bar',
    chartData: [
      { region: 'North America', Q1: 12.5, Q2: 14.2, Q3: 15.8, Q4: 18.4 },
      { region: 'Europe', Q1: 9.8, Q2: 10.5, Q3: 12.1, Q4: 13.6 },
      { region: 'Asia-Pacific', Q1: 15.2, Q2: 16.8, Q3: 18.5, Q4: 21.2 },
      { region: 'Latin America', Q1: 4.1, Q2: 4.5, Q3: 5.2, Q4: 6.0 }
    ],
    tableData: {
      headers: ['Region', 'Q1 ($M)', 'Q2 ($M)', 'Q3 ($M)', 'Q4 ($M)', 'Total ($M)'],
      rows: [
        ['North America', '12.5', '14.2', '15.8', '18.4', '60.9'],
        ['Europe', '9.8', '10.5', '12.1', '13.6', '46.0'],
        ['Asia-Pacific', '15.2', '16.8', '18.5', '21.2', '71.7'],
        ['Latin America', '4.1', '4.5', '5.2', '6.0', '19.8']
      ]
    },
    showTableInChat: false,
    narrative: 'Based on the 2025 fiscal records, Asia-Pacific led overall growth with $71.7M in total revenue, followed closely by North America at $60.9M. All regions displayed strong quarter-over-quarter upward momentum, driven by Q3 product launches.',
    structuredInsights: [
      {
        category: 'Key Growth Driver',
        title: 'APAC Market Expansion',
        description: 'Strong enterprise sales in Japan and Singapore drove a 39% increase from Q1 to Q4 in the APAC region.'
      },
      {
        category: 'Observation',
        title: 'European Acceleration',
        description: 'Europe experienced steady acceleration in Q3/Q4 due to new regulatory compliance features.'
      },
      {
        category: 'Next Step',
        title: 'Resource Allocation',
        description: 'Allocate additional marketing budget to Latin America to capture emerging enterprise demand in Q1 2026.'
      }
    ],
    sqlCode: `SELECT region, 
       SUM(CASE WHEN quarter = 'Q1' THEN revenue ELSE 0 END) AS Q1,
       SUM(CASE WHEN quarter = 'Q2' THEN revenue ELSE 0 END) AS Q2,
       SUM(CASE WHEN quarter = 'Q3' THEN revenue ELSE 0 END) AS Q3,
       SUM(CASE WHEN quarter = 'Q4' THEN revenue ELSE 0 END) AS Q4
FROM sales_data_2025
GROUP BY region
ORDER BY SUM(revenue) DESC;`
  },
  {
    id: 'q2',
    prompt: 'Show the monthly active user (MAU) growth over the last 12 months.',
    shortLabel: 'Monthly Active User Growth',
    chartType: 'line',
    chartData: [
      { month: 'Jan', Enterprise: 120, SMB: 450, Consumer: 1200 },
      { month: 'Feb', Enterprise: 135, SMB: 480, Consumer: 1250 },
      { month: 'Mar', Enterprise: 150, SMB: 520, Consumer: 1310 },
      { month: 'Apr', Enterprise: 180, SMB: 580, Consumer: 1400 },
      { month: 'May', Enterprise: 210, SMB: 630, Consumer: 1480 },
      { month: 'Jun', Enterprise: 250, SMB: 700, Consumer: 1550 },
      { month: 'Jul', Enterprise: 290, SMB: 780, Consumer: 1620 },
      { month: 'Aug', Enterprise: 340, SMB: 850, Consumer: 1700 },
      { month: 'Sep', Enterprise: 400, SMB: 920, Consumer: 1810 },
      { month: 'Oct', Enterprise: 460, SMB: 1010, Consumer: 1950 },
      { month: 'Nov', Enterprise: 530, SMB: 1120, Consumer: 2120 },
      { month: 'Dec', Enterprise: 610, SMB: 1250, Consumer: 2350 }
    ],
    tableData: {
      headers: ['Month', 'Enterprise (k)', 'SMB (k)', 'Consumer (k)', 'Total MAU (k)'],
      rows: [
        ['Jan', '120', '450', '1200', '1770'],
        ['Apr', '180', '580', '1400', '2160'],
        ['Jul', '290', '780', '1620', '2690'],
        ['Oct', '460', '1010', '1950', '3420'],
        ['Dec', '610', '1250', '2350', '4210']
      ]
    },
    showTableInChat: false,
    narrative: 'Monthly Active Users (MAU) grew consistently across all customer tiers, ending the year with a remarkable 4.21M total MAU. Enterprise users exhibited the highest compound monthly growth rate (CMGR), growing over 5x from 120k to 610k active accounts.',
    structuredInsights: [
      {
        category: 'Key Trend',
        title: 'Enterprise Adoption Surge',
        description: 'Enterprise user base surged by 408% year-over-year, driven by the rollout of Advanced SSO and custom workflows.'
      },
      {
        category: 'Retention Indicator',
        title: 'Consistent Consumer Base',
        description: 'Consumer MAU steadily expanded by nearly 100% with extremely low month-over-month churn.'
      },
      {
        category: 'Strategic Recommendation',
        title: 'Expand SMB Support',
        description: 'With SMB MAU reaching 1.25M, establishing dedicated success teams will help convert self-serve users to annual contracts.'
      }
    ],
    sqlCode: `SELECT DATE_TRUNC('month', login_timestamp) AS month,
       COUNT(DISTINCT CASE WHEN account_type = 'Enterprise' THEN user_id END) AS Enterprise,
       COUNT(DISTINCT CASE WHEN account_type = 'SMB' THEN user_id END) AS SMB,
       COUNT(DISTINCT CASE WHEN account_type = 'Consumer' THEN user_id END) AS Consumer
FROM user_activity_logs
WHERE login_timestamp >= NOW() - INTERVAL '12 months'
GROUP BY 1
ORDER BY 1 ASC;`
  },
  {
    id: 'q3',
    prompt: 'Compare product adoption vs customer churn risk across customer segments.',
    shortLabel: 'Adoption vs Churn Risk (Comparison)',
    chartType: 'heatmap',
    chartData: {
      yAxis: ['Enterprise Tier 1', 'Enterprise Tier 2', 'Mid-Market', 'SMB Fast Growth', 'Small Business'],
      xAxis: ['Core Platform', 'Analytics Module', 'AI Co-pilot', 'Billing Integration', 'API Access'],
      matrix: [
        [ { value: 92, risk: 'Low', score: 1 }, { value: 85, risk: 'Low', score: 1 }, { value: 78, risk: 'Medium', score: 2 }, { value: 95, risk: 'Low', score: 1 }, { value: 88, risk: 'Low', score: 1 } ],
        [ { value: 81, risk: 'Low', score: 1 }, { value: 65, risk: 'Medium', score: 2 }, { value: 45, risk: 'High', score: 3 }, { value: 72, risk: 'Medium', score: 2 }, { value: 60, risk: 'Medium', score: 2 } ],
        [ { value: 75, risk: 'Medium', score: 2 }, { value: 55, risk: 'Medium', score: 2 }, { value: 30, risk: 'High', score: 3 }, { value: 68, risk: 'Medium', score: 2 }, { value: 42, risk: 'High', score: 3 } ],
        [ { value: 89, risk: 'Low', score: 1 }, { value: 72, risk: 'Medium', score: 2 }, { value: 65, risk: 'Medium', score: 2 }, { value: 84, risk: 'Low', score: 1 }, { value: 50, risk: 'Medium', score: 2 } ],
        [ { value: 62, risk: 'Medium', score: 2 }, { value: 35, risk: 'High', score: 3 }, { value: 15, risk: 'Critical', score: 4 }, { value: 48, risk: 'High', score: 3 }, { value: 20, risk: 'Critical', score: 4 } ]
      ]
    },
    tableData: {
      headers: ['Segment', 'Avg Adoption (%)', 'AI Co-pilot Adoption', 'Churn Risk Level', 'Recommended Action'],
      rows: [
        ['Enterprise Tier 1', '87.6%', '78.0%', 'Low Risk', 'Upsell custom AI models'],
        ['Enterprise Tier 2', '64.6%', '45.0%', 'Medium Risk', 'Drive AI Co-pilot workshops'],
        ['Mid-Market', '54.0%', '30.0%', 'Medium-High Risk', 'Promote bundled pricing'],
        ['SMB Fast Growth', '72.0%', '65.0%', 'Low-Medium Risk', 'Automate self-serve upgrades'],
        ['Small Business', '36.0%', '15.0%', 'Critical Risk', 'Targeted re-engagement campaigns']
      ]
    },
    showTableInChat: true,
    narrative: 'This comparative heatmap reveals a stark inverse correlation between advanced feature adoption (particularly AI Co-pilot and Analytics) and customer churn risk. Enterprise Tier 1 shows deep adoption across all modules with minimal risk, whereas Small Business segments exhibit critical churn risk tied to underutilization of add-on modules.',
    structuredInsights: [
      {
        category: 'Critical Risk',
        title: 'Small Business AI Underutilization',
        description: 'Small Businesses have only 15% adoption of the AI Co-pilot, leading to perceived low ROI and Critical churn risk.'
      },
      {
        category: 'Opportunity',
        title: 'SMB Fast Growth Expansion',
        description: 'SMB Fast Growth accounts show high adoption (65% for AI, 89% Core). They are prime candidates for automated premium feature tiering.'
      },
      {
        category: 'Prescriptive Strategy',
        title: 'Targeted Onboarding Campaigns',
        description: 'Implement mandatory 14-day guided onboarding for Analytics and AI modules specifically for Mid-Market and Small Business tiers.'
      }
    ],
    sqlCode: `SELECT c.segment,
       AVG(p.core_adoption_rate) AS core_adoption,
       AVG(p.analytics_adoption_rate) AS analytics_adoption,
       AVG(p.ai_copilot_adoption) AS ai_copilot_adoption,
       AVG(p.billing_adoption) AS billing_adoption,
       AVG(p.api_adoption) AS api_adoption,
       CASE 
           WHEN AVG(p.overall_health_score) > 80 THEN 'Low'
           WHEN AVG(p.overall_health_score) > 60 THEN 'Medium'
           WHEN AVG(p.overall_health_score) > 40 THEN 'High'
           ELSE 'Critical'
       END AS churn_risk
FROM customer_health_metrics c
JOIN product_usage_stats p ON c.customer_id = p.customer_id
GROUP BY c.segment
ORDER BY AVG(p.overall_health_score) DESC;`
  }
];
