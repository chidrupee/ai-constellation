const API_BASE_URL = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace(/\/$/, '') : '';

export async function runNarrativeQuery(prompt, jobId) {
  const url = API_BASE_URL ? `${API_BASE_URL}/run` : '/run';
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: prompt,
      job_id: jobId,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'The backend request failed.');
  }

  return response.json();
}
