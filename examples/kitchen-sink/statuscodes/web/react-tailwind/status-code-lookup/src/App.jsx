import './index.css'
import { useState } from 'react'

const statusCodes = {
  200: { title: 'OK', category: 'Success', description: 'The request succeeded.' },
  201: { title: 'Created', category: 'Success', description: 'The request succeeded and a new resource was created.' },
  204: { title: 'No Content', category: 'Success', description: 'The request succeeded but there is no content to return.' },
  301: { title: 'Moved Permanently', category: 'Redirection', description: 'The resource has been permanently moved to a new URL.' },
  400: { title: 'Bad Request', category: 'Client Error', description: 'The server cannot process the request due to client error.' },
  401: { title: 'Unauthorized', category: 'Client Error', description: 'Authentication is required to access the resource.' },
  403: { title: 'Forbidden', category: 'Client Error', description: 'The server understood the request but refuses to authorize it.' },
  404: { title: 'Not Found', category: 'Client Error', description: 'The requested resource could not be found.' },
  500: { title: 'Internal Server Error', category: 'Server Error', description: 'The server encountered an unexpected condition.' },
}

export default function App() {
  const [code, setCode] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const lookup = (value) => {
    const num = String(value).trim()
    if (!num) return
    setCode(num)
    if (statusCodes[num]) {
      setResult(statusCodes[num])
      setError('')
    } else {
      setResult(null)
      setError(`Status code ${num} not found in the local list.`)
    }
  }

  return (
    <div className="app-container">
      <div className="app-box">
        <h1 className="app-title">Status Code Lookup</h1>
        <p className="app-subtitle">Enter an HTTP status code to see its meaning and usage.</p>

        <div className="app-row">
          <input
            type="number"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && lookup(code)}
            placeholder="e.g. 200, 404, 500"
            className="app-input"
          />
          <button onClick={() => lookup(code)} className="app-btn">
            Search
          </button>
        </div>

        <div className="app-quick">
          {[200, 201, 400, 401, 403, 404, 500].map((c) => (
            <button key={c} onClick={() => lookup(c)} className="app-chip">
              {c}
            </button>
          ))}
        </div>

        {error && <div className="app-error">{error}</div>}

        {result && (
          <div className="app-card">
            <div>
              <span className="app-code">{code}</span>
              <span className="app-category">{result.category}</span>
            </div>
            <h2 className="app-result-title">{result.title}</h2>
            <p className="app-desc">{result.description}</p>
          </div>
        )}
      </div>
    </div>
  )
}
