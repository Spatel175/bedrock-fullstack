import React, { useState } from 'react';
import './App.css';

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

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Request failed');
      }

      setResponse(data.response);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 Amazon Bedrock Demo</h1>
        <p>Fullstack app for testing Bedrock AI capabilities</p>
      </header>

      <main className="App-main">
        <form onSubmit={handleSubmit} className="input-form">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt here..."
            rows="4"
            disabled={loading}
          />
          <button type="submit" disabled={loading || !prompt.trim()}>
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
        <p>Built with React + Express + AWS Bedrock</p>
      </footer>
    </div>
  );
}

export default App;