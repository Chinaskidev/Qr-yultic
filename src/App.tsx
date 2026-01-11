import { useState } from 'react'
import { QRGenerator } from './components/QRGenerator'
import { QRScanner } from './components/QRScanner'

type Tab = 'generator' | 'scanner'

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('generator')

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          QR Code App
        </h1>

        <div className="flex justify-center mb-6">
          <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1">
            <button
              onClick={() => setActiveTab('generator')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'generator'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Generator
            </button>
            <button
              onClick={() => setActiveTab('scanner')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'scanner'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Scanner
            </button>
          </div>
        </div>

        {activeTab === 'generator' ? <QRGenerator /> : <QRScanner />}
      </div>
    </div>
  )
}

export default App
