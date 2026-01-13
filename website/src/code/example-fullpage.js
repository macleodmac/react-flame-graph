import { useState, useCallback } from 'react';
import { FlameGraph } from 'react-flame-graph';
import AutoSizer from 'react-virtualized-auto-sizer';

export default function FullPageExample({ data }) {
  const [focusedNode, setFocusedNode] = useState(null);
  const [itemHeight, setItemHeight] = useState(20);

  const handleChange = useCallback((node) => {
    setFocusedNode(node);
  }, []);

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      {/* Sidebar with controls and info */}
      <div style={{ width: '320px', padding: '24px' }}>
        <h3>Controls</h3>
        <label>Span Height: {itemHeight}px</label>
        <input
          type="range"
          min="10"
          max="50"
          value={itemHeight}
          onChange={(e) => setItemHeight(Number(e.target.value))}
        />

        <h3>Node Information</h3>
        {focusedNode ? (
          <div>
            <p><strong>Name:</strong> {focusedNode.name}</p>
            <p><strong>Value:</strong> {focusedNode.value}ms</p>
          </div>
        ) : (
          <p>Click on a node to view details</p>
        )}
      </div>

      {/* Main chart area */}
      <div style={{ flex: 1 }}>
        <AutoSizer>
          {({ height, width }) => (
            <FlameGraph
              data={data}
              height={height}
              width={width}
              itemHeight={itemHeight}
              onChange={handleChange}
            />
          )}
        </AutoSizer>
      </div>
    </div>
  );
}
