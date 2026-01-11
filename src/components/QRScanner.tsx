import { useEffect, useRef, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'

export function QRScanner() {
  const [result, setResult] = useState<string | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const scannerRef = useRef<Html5Qrcode | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const startScanning = async () => {
    setError(null)
    setResult(null)

    try {
      if (!scannerRef.current) {
        scannerRef.current = new Html5Qrcode('qr-reader')
      }

      await scannerRef.current.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText) => {
          setResult(decodedText)
          stopScanning()
        },
        () => {}
      )
      setIsScanning(true)
    } catch (err) {
      setError('Could not access camera. Please ensure camera permissions are granted.')
      console.error(err)
    }
  }

  const stopScanning = async () => {
    if (scannerRef.current?.isScanning) {
      await scannerRef.current.stop()
      setIsScanning(false)
    }
  }

  useEffect(() => {
    return () => {
      if (scannerRef.current?.isScanning) {
        scannerRef.current.stop()
      }
    }
  }, [])

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result)
    }
  }

  const isUrl = result?.startsWith('http://') || result?.startsWith('https://')

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800">QR Code Scanner</h2>

      <div
        ref={containerRef}
        id="qr-reader"
        className="w-full max-w-md aspect-square bg-gray-100 rounded-lg overflow-hidden"
      />

      {error && (
        <div className="w-full max-w-md p-3 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {result && (
        <div className="w-full max-w-md p-4 bg-green-50 rounded-lg border border-green-200">
          <p className="text-sm font-medium text-gray-700 mb-2">Scanned Result:</p>
          <p className="text-gray-900 break-all">{result}</p>
          <div className="flex gap-2 mt-3">
            <button
              onClick={copyToClipboard}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm"
            >
              Copy
            </button>
            {isUrl && (
              <a
                href={result}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                Open Link
              </a>
            )}
          </div>
        </div>
      )}

      <div className="flex gap-4">
        {!isScanning ? (
          <button
            onClick={startScanning}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Start Scanning
          </button>
        ) : (
          <button
            onClick={stopScanning}
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Stop Scanning
          </button>
        )}
      </div>
    </div>
  )
}
