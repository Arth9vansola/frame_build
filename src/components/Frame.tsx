import React from 'react'

interface FrameNode {
  id: string
  children: FrameNode[]
}

interface FrameProps {
  frame: FrameNode
  depth: number
  selectedFrameId: string | null
  onSelectFrame: (frameId: string) => void
  onRemoveFrame: (frameId: string) => void
}

const Frame: React.FC<FrameProps> = ({ frame, depth, selectedFrameId, onSelectFrame, onRemoveFrame }) => {
  const isSelected = selectedFrameId === frame.id
  const frameClassName = `frame-${frame.id}`
  const wrapperClassName = `wrapper-${frame.id}`
  const borderColor = ['border-blue-500', 'border-purple-500', 'border-pink-500', 'border-green-500', 'border-yellow-500']
  const currentBorderColor = borderColor[depth % borderColor.length]

  return (
    <div 
      className={`${frameClassName} p-4 my-2 border-2 ${currentBorderColor} rounded-lg cursor-pointer transition-all ${
        isSelected ? 'ring-4 ring-orange-400 bg-orange-50 scale-[1.01]' : 'bg-opacity-5 hover:bg-opacity-10'
      }`}
      onClick={(e) => {
        e.stopPropagation()
        onSelectFrame(frame.id)
      }}
    >
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 rounded text-sm font-semibold ${
            isSelected ? 'bg-orange-200 text-orange-900' : 'bg-blue-100 text-blue-800'
          }`}>
            frame-{frame.id} {isSelected && '✓'}
          </span>
          <span className="text-gray-600 text-xs">Depth: {depth}</span>
        </div>
        {depth > 0 && (
          <button
            onClick={(e) => {
              e.stopPropagation()
              onRemoveFrame(frame.id)
            }}
            className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-sm font-medium transition-colors"
          >
            🗑 Remove
          </button>
        )}
      </div>

        {frame.children.length > 0 ? (
          <div className="space-y-2">
            {frame.children.map(child => (
              <Frame
                key={child.id}
                frame={child}
                depth={depth + 1}
                selectedFrameId={selectedFrameId}
                onSelectFrame={onSelectFrame}
                onRemoveFrame={onRemoveFrame}
              />
            ))}
          </div>
        ) : (
          <div className="text-gray-400 italic text-sm py-4">
            Click this frame to select, then use top button to add children
          </div>
        )}
    </div>
  )
}

export default Frame
