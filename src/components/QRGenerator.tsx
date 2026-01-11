import { useState, useRef } from 'react'
import { QRCodeCanvas } from 'qrcode.react'

export function QRGenerator() {
  const [text, setText] = useState('')
  const [size, setSize] = useState(256)
  const qrRef = useRef<HTMLDivElement>(null)

  const downloadQR = () => {
    const canvas = qrRef.current?.querySelector('canvas')
    if (canvas) {
      const url = canvas.toDataURL('image/png')
      const link = document.createElement('a')
      link.download = 'qrcode.png'
      link.href = url
      link.click()
    }
  }

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800">QR Code Generator</h2>

      <div className="w-full max-w-md">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Enter text or URL
        </label>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="https://example.com"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        />
      </div>

      <div className="w-full max-w-md">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Size: {size}px
        </label>
        <input
          type="range"
          min="128"
          max="512"
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div ref={qrRef} className="p-4 bg-white rounded-lg border-2 border-gray-200">
        <QRCodeCanvas
          value={text || 'https://example.com'}
          size={size}
          level="H"
          includeMargin
        />
      </div>

      <button
        onClick={downloadQR}
        disabled={!text}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        Download QR Code
      </button>
    </div>
  )
}
