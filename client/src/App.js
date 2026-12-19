import React, { useState } from 'react';
import './App.css';

// For local development, use localhost. For production, set REACT_APP_API_URL
const API_URL = process.env.REACT_APP_API_URL || '';

function App() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResponse('');

    // Check if API URL is configured
    if (!API_URL) {
      setError('Backend API not configured. Please deploy the Lambda function and set REACT_APP_API_URL environment variable.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API_URL}/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}: Request failed`);
      }

      setResponse(data.response);
    } catch (err) {
      console.error('Fetch error:', err);
      setError(err.message || 'Failed to connect to backend. Make sure the Lambda function is deployed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 Amazon Bedrock Demo</h1>
        <p>Fullstack app deployed on AWS Amplify</p>
      </header>

      <main className="App-main">
        {!API_URL && (
          <div className="warning-message">
            ⚠️ <strong>Backend Not Configured</strong>
            <p>To use this app, you need to:</p>
            <ol>
              <li>Deploy the Lambda function (see DEPLOYMENT.md)</li>
              <li>Set <code>REACT_APP_API_URL</code> in Amplify environment variables</li>
              <li>Redeploy the app</li>
            </ol>
          </div>
        )}

        <form onSubmit={handleSubmit} className="input-form">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt here..."
            rows="4"
            disabled={loading || !API_URL}
          />
          <button type="submit" disabled={loading || !prompt.trim() || !API_URL}>
            {loading ? 'Generating...' : 'Generate'}
          </button>
        </form>

        {error && (
          <div className="error-message">
            ❌ Error: {error}
          </div>
        )}

        {response && (
          <div className="response-box">
            <h3>Response:</h3>
            <pre>{response}</pre>
          </div>
        )}
      </main>

      <footer className="App-footer">
        <p>Powered by AWS Amplify + Lambda + Bedrock</p>
      </footer>
    </div>
  );
}

export default App;