import { useState, useCallback } from 'react';
import { FlameGraph } from 'react-flame-graph';
import AutoSizer from 'react-virtualized-auto-sizer';
import styles from './FullPageExample.module.css';

interface Node {
  name: string;
  value: number;
  children?: Node[];
  tooltip?: string;
  backgroundColor?: string;
  color?: string;
}

interface FullPageExampleProps {
  data: Node;
}

export default function FullPageExample({ data }: FullPageExampleProps) {
  const [focusedNode, setFocusedNode] = useState<Node | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [highlightedNodes, setHighlightedNodes] = useState<Set<string>>(
    new Set()
  );
  const [itemHeight, setItemHeight] = useState(20);
  const [darkMode, setDarkMode] = useState(false);

  const handleChange = useCallback((node: Node) => {
    setFocusedNode(node);
  }, []);

  const handleSearch = useCallback(
    (term: string) => {
      setSearchTerm(term);
      if (!term.trim()) {
        setHighlightedNodes(new Set());
        return;
      }

      const matches = new Set<string>();
      const searchLower = term.toLowerCase();

      function traverse(node: Node) {
        if (node.name.toLowerCase().includes(searchLower)) {
          matches.add(node.name);
        }
        if (node.children) {
          node.children.forEach(traverse);
        }
      }

      traverse(data);
      setHighlightedNodes(matches);
    },
    [data]
  );

  const getTotalValue = (node: Node | null): number => {
    return node?.value || data.value;
  };

  const getPercentage = (value: number, total: number): string => {
    return ((value / total) * 100).toFixed(2);
  };

  const totalValue = getTotalValue(focusedNode || data);

  return (
    <div className={`${styles.container} ${darkMode ? styles.dark : ''}`}>
      <div className={styles.sidebar}>
        <div className={styles.controls}>
          <h3>Controls</h3>
          <div className={styles.controlGroup}>
            <label htmlFor="search">Search:</label>
            <input
              id="search"
              type="text"
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search nodes..."
              className={styles.searchInput}
            />
            {highlightedNodes.size > 0 && (
              <div className={styles.searchResults}>
                Found {highlightedNodes.size} match(es)
              </div>
            )}
          </div>
          <div className={styles.controlGroup}>
            <label htmlFor="itemHeight">
              Span Height: <strong>{itemHeight}px</strong>
            </label>
            <input
              id="itemHeight"
              type="range"
              min="10"
              max="50"
              step="1"
              value={itemHeight}
              onChange={(e) => setItemHeight(Number(e.target.value))}
              className={styles.slider}
            />
            <div className={styles.sliderLabels}>
              <span>10px</span>
              <span>50px</span>
            </div>
          </div>
          <div className={styles.controlGroup}>
            <label className={styles.toggleLabel}>
              <input
                type="checkbox"
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
                className={styles.checkbox}
              />
              <span className={styles.toggleText}>Dark Mode</span>
            </label>
          </div>
        </div>

        <div className={styles.info}>
          <h3>Node Information</h3>
          {focusedNode ? (
            <div className={styles.nodeDetails}>
              <div className={styles.detailRow}>
                <strong>Name:</strong>
                <span>{focusedNode.name}</span>
              </div>
              <div className={styles.detailRow}>
                <strong>Value:</strong>
                <span>{focusedNode.value}ms</span>
              </div>
              <div className={styles.detailRow}>
                <strong>Percentage:</strong>
                <span>
                  {getPercentage(focusedNode.value, totalValue)}%
                </span>
              </div>
              {focusedNode.children && (
                <div className={styles.detailRow}>
                  <strong>Children:</strong>
                  <span>{focusedNode.children.length}</span>
                </div>
              )}
              {focusedNode.tooltip && (
                <div className={styles.detailRow}>
                  <strong>Description:</strong>
                  <span>{focusedNode.tooltip}</span>
                </div>
              )}
            </div>
          ) : (
            <div className={styles.nodeDetails}>
              <p className={styles.hint}>
                Click on a node in the flame graph to view details
              </p>
            </div>
          )}
        </div>

        <div className={styles.legend}>
          <h3>Legend</h3>
          <div className={styles.legendItems}>
            <div className={styles.legendItem}>
              <div
                className={styles.legendColor}
                style={{ backgroundColor: '#10b981' }}
              />
              <span>Database Operations</span>
            </div>
            <div className={styles.legendItem}>
              <div
                className={styles.legendColor}
                style={{ backgroundColor: '#3b82f6' }}
              />
              <span>Authentication</span>
            </div>
            <div className={styles.legendItem}>
              <div
                className={styles.legendColor}
                style={{ backgroundColor: '#8b5cf6' }}
              />
              <span>Caching</span>
            </div>
            <div className={styles.legendItem}>
              <div
                className={styles.legendColor}
                style={{ backgroundColor: '#f59e0b' }}
              />
              <span>Security</span>
            </div>
            <div className={styles.legendItem}>
              <div
                className={styles.legendColor}
                style={{ backgroundColor: '#ef4444' }}
              />
              <span>External Services</span>
            </div>
          </div>
        </div>

        <div className={styles.instructions}>
          <h3>Instructions</h3>
          <ul>
            <li>Click any node to zoom in and view details</li>
            <li>Click the currently focused node to zoom out</li>
            <li>Scroll vertically to see deeper call stacks</li>
            <li>Use the search box to highlight specific nodes</li>
            <li>Adjust the span height slider to change row size</li>
            <li>Hover over nodes to see tooltips</li>
          </ul>
        </div>
      </div>

      <div className={styles.chartContainer}>
        <div className={styles.header}>
          <h2>Application Performance Profile</h2>
          <div className={styles.stats}>
            <span className={styles.stat}>
              Total Time: <strong>{totalValue}ms</strong>
            </span>
            {focusedNode && focusedNode !== data && (
              <span className={styles.stat}>
                Viewing: <strong>{focusedNode.name}</strong>
              </span>
            )}
          </div>
        </div>
        <div className={styles.chart}>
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
    </div>
  );
}
