import React, { useState } from 'react'
import Frame from './components/Frame'

interface FrameNode {
  id: string
  children: FrameNode[]
}

const App: React.FC = () => {
  const [mainFrame, setMainFrame] = useState<FrameNode>({
    id: 'main',
    children: []
  })
  const [idCounter, setIdCounter] = useState(1)
  const [selectedFrameId, setSelectedFrameId] = useState<string | null>(null)

  const addChildToSelected = (): void => {
    if (!selectedFrameId) {
      alert('Please select a frame first by clicking on it')
      return
    }

    const newId = `frame-${idCounter}`
    setIdCounter(idCounter + 1)

    const addChildRecursively = (node: FrameNode): FrameNode => {
      if (node.id === selectedFrameId) {
        return {
          ...node,
          children: [
            ...node.children,
            { id: newId, children: [] }
          ]
        }
      }
      return {
        ...node,
        children: node.children.map(child => addChildRecursively(child))
      }
    }

    setMainFrame(addChildRecursively(mainFrame))
  }

  const removeFrame = (frameId: string): void => {
    const removeRecursively = (node: FrameNode): FrameNode => {
      return {
        ...node,
        children: node.children
          .filter(child => child.id !== frameId)
          .map(child => removeRecursively(child))
      }
    }

    setMainFrame(removeRecursively(mainFrame))
    if (selectedFrameId === frameId) {
      setSelectedFrameId(null)
    }
  }

  const resetFrames = (): void => {
    setMainFrame({ id: 'main', children: [] })
    setIdCounter(1)
    setSelectedFrameId(null)
  }

  const selectFrame = (frameId: string): void => {
    setSelectedFrameId(frameId)
  }

  const exportFrameStructure = (): void => {
    const json = JSON.stringify(mainFrame, null, 2)
    console.log('Frame Structure:', json)
    alert('Frame structure exported to console. Check developer tools.')
  }

  const getFrameCount = (node: FrameNode): number => {
    return 1 + node.children.reduce((sum, child) => sum + getFrameCount(child), 0)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dynamic Frame Builder</h1>
          <p className="text-gray-600">Click on frames to select, then use the add button to create children</p>
        </div>

        {/* Control Panel */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex gap-4 items-center flex-wrap">
              <button
                onClick={addChildToSelected}
                disabled={!selectedFrameId}
                className={`px-8 py-3 text-white rounded-lg font-medium transition-colors shadow-md text-lg ${
                  selectedFrameId
                    ? 'bg-green-500 hover:bg-green-600 cursor-pointer'
                    : 'bg-gray-400 cursor-not-allowed opacity-50'
                }`}
              >
                ➕ Add Frame to Selected
              </button>
              
              <div className="text-sm font-semibold px-4 py-2 bg-orange-100 text-orange-900 rounded-lg">
                {selectedFrameId ? `Selected: ${selectedFrameId}` : 'No frame selected - Click a frame to select'}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={exportFrameStructure}
                className="px-6 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition-colors shadow-md"
              >
                📊 Export
              </button>
              <button
                onClick={resetFrames}
                className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors shadow-md"
              >
                🔄 Reset
              </button>
            </div>

            <div className="text-right">
              <p className="text-sm text-gray-600">Total Frames: <span className="font-bold text-lg text-blue-600">{getFrameCount(mainFrame)}</span></p>
            </div>
          </div>
        </div>

        {/* Frame Structure */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Frame Hierarchy</h2>
          <div className="p-4 bg-gray-50 rounded-lg border-2 border-gray-200 min-h-96">
            <div 
              className={`frame-main p-4 border-2 border-blue-500 rounded-lg cursor-pointer transition-all ${
                selectedFrameId === 'main' ? 'ring-4 ring-orange-400 bg-orange-50 scale-[1.01]' : 'bg-blue-50'
              }`}
              onClick={() => selectFrame('main')}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className={`px-3 py-1 rounded text-sm font-semibold ${
                  selectedFrameId === 'main' ? 'bg-orange-200 text-orange-900' : 'bg-blue-200 text-blue-900'
                }`}>
                  Main Frame {selectedFrameId === 'main' && '✓'}
                </span>
                <span className="text-gray-600 text-xs">Root</span>
              </div>

                {mainFrame.children.length > 0 ? (
                  <div className="space-y-2">
                    {mainFrame.children.map(child => (
                      <Frame
                        key={child.id}
                        frame={child}
                        depth={1}
                        selectedFrameId={selectedFrameId}
                        onSelectFrame={selectFrame}
                        onRemoveFrame={removeFrame}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-gray-400 italic text-sm py-8">
                    No frames yet. Click "Main Frame" to select it, then click the add button.
                  </div>
                )}
            </div>
          </div>
        </div>

        {/* Information Panel */}
        <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
          <h3 className="text-lg font-bold text-blue-900 mb-2">How to use:</h3>
          <ul className="text-blue-800 space-y-1 text-sm">
            <li>1️⃣ Click on any frame to select it (turns orange with ✓)</li>
            <li>2️⃣ Click "➕ Add Frame to Selected" to add a child to that frame</li>
            <li>3️⃣ Each frame automatically gets unique CSS classes: frame-[id] and wrapper-[id]</li>
            <li>4️⃣ Click "🗑 Remove" on any child frame to delete it</li>
            <li>5️⃣ Click "📊 Export" to see the JSON structure in console</li>
            <li>6️⃣ Click "🔄 Reset" to start over</li>
          </ul>
        </div>

        {/* For Selenium Integration */}
        <div className="mt-8 bg-green-50 border-l-4 border-green-500 p-6 rounded">
          <h3 className="text-lg font-bold text-green-900 mb-2">For Selenium Automation:</h3>
          <p className="text-green-800 text-sm mb-3">All frames have these CSS classes for easy selection:</p>
          <code className="bg-gray-800 text-green-400 p-3 rounded text-xs block overflow-x-auto">
            {`.frame-main, .wrapper-main`}<br/>
            {`.frame-frame-1, .wrapper-frame-1`}<br/>
            {`.frame-frame-2, .wrapper-frame-2`}<br/>
            {`... and so on for each frame`}
          </code>
        </div>
      </div>
    </div>
  )
}

export default App
