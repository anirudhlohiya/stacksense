import { useState } from 'react'
import InputForm from './pages/InputForm.jsx'
import Results from './pages/Results.jsx'
import './App.css'

export default function App() {
  const [result, setResult] = useState(null)
  const [formData, setFormData] = useState(null)

  const handleResult = (data, form) => {
    setResult(data)
    setFormData(form)
  }

  const handleReset = () => {
    setResult(null)
    setFormData(null)
  }

  return (
    <div className="app">
      {!result
        ? <InputForm onResult={handleResult} />
        : <Results result={result} formData={formData} onReset={handleReset} />
      }
    </div>
  )
}
