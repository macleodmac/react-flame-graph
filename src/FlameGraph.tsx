import type { ChartData, ChartNode, ItemData, RawData } from './types';

import React, {
  forwardRef,
  MouseEvent,
  useCallback,
  useImperativeHandle,
  useMemo,
  useState,
} from 'react';
import { FixedSizeList as List } from 'react-window';
import ItemRenderer from './ItemRenderer';
import { rowHeight } from './constants';

// Custom SVG element factory that creates a scrollable SVG with proper width
const createScrollableSVG = (viewportWidth: number, contentWidth: number) => {
  return React.forwardRef<SVGSVGElement, React.SVGProps<SVGSVGElement>>(
    (props, ref) => {
      // Preserve react-window's style but ensure width allows scrolling
      const svgWidth = Math.max(viewportWidth, contentWidth);
      // Extract width from style if present, but use our calculated width
      const { width: styleWidth, ...restStyle } = props.style || {};
      return (
        <svg
          {...props}
          ref={ref}
          width={svgWidth}
          style={{
            ...restStyle,
            width: svgWidth,
            overflowX: 'auto',
            overflowY: 'hidden',
            display: 'block',
            minWidth: svgWidth,
          }}
        />
      );
    }
  );
};

type Props = {
  data: ChartData;
  disableDefaultTooltips?: boolean;
  height: number;
  itemHeight?: number;
  onChange?: (chartNode: ChartNode, uid: any) => void;
  onMouseMove?: (event: MouseEvent, node: RawData) => void;
  onMouseOut?: (event: MouseEvent, node: RawData) => void;
  onMouseOver?: (event: MouseEvent, node: RawData) => void;
  width: number;
};

export type FlameGraphHandle = {
  focusNode: (uid: any) => void;
};

// Shared context between the App and individual List item renderers.
// Memoize this wrapper object to avoid breaking React.memo's comparison.
const getItemData = (
  data: ChartData,
  disableDefaultTooltips: boolean,
  focusedNode: ChartNode,
  focusNode: (uid: any) => void,
  handleMouseEnter: (event: MouseEvent, node: RawData) => void,
  handleMouseLeave: (event: MouseEvent, node: RawData) => void,
  handleMouseMove: (event: MouseEvent, node: RawData) => void,
  itemHeight: number,
  width: number
): ItemData => ({
  data,
  disableDefaultTooltips,
  focusedNode,
  focusNode,
  handleMouseEnter,
  handleMouseLeave,
  handleMouseMove,
  itemHeight,
  scale: (value) => (value / focusedNode.width) * width,
});

const FlameGraph = forwardRef<FlameGraphHandle, Props>(function FlameGraph(
  {
    data,
    disableDefaultTooltips,
    height,
    itemHeight = rowHeight,
    onChange,
    onMouseMove,
    onMouseOut,
    onMouseOver,
    width,
  },
  ref
) {
  // Select the root node by default.
  const [focusedNode, setFocusedNode] = useState(() => data.nodes[data.root]);

  const focusNode = useCallback(
    (uid: any) => {
      const { nodes } = data;
      const chartNode = nodes[uid];
      setFocusedNode(chartNode);

      if (typeof onChange === 'function') {
        onChange(chartNode, uid);
      }
    },
    [data, onChange]
  );

  useImperativeHandle(
    ref,
    () => ({
      focusNode,
    }),
    [focusNode]
  );

  const handleMouseEnter = useCallback(
    (event: MouseEvent, rawData: RawData) => {
      if (typeof onMouseOver === 'function') {
        onMouseOver(event, rawData);
      }
    },
    [onMouseOver]
  );

  const handleMouseLeave = useCallback(
    (event: MouseEvent, rawData: RawData) => {
      if (typeof onMouseOut === 'function') {
        onMouseOut(event, rawData);
      }
    },
    [onMouseOut]
  );

  const handleMouseMoveCallback = useCallback(
    (event: MouseEvent, rawData: RawData) => {
      if (typeof onMouseMove === 'function') {
        onMouseMove(event, rawData);
      }
    },
    [onMouseMove]
  );

  const itemData = getItemData(
    data,
    !!disableDefaultTooltips,
    focusedNode,
    focusNode,
    handleMouseEnter,
    handleMouseLeave,
    handleMouseMoveCallback,
    itemHeight,
    width
  );

  // Calculate content width: viewport width plus margins (default marginX is 4px, doubled for both sides)
  // Add extra padding to ensure scrolling works
  const marginX = 4; // Default marginX from LabeledRect
  const contentWidth = width + marginX * 2;
  const ScrollableSVG = useMemo(
    () => createScrollableSVG(width, contentWidth),
    [width, contentWidth]
  );

  return (
    <List
      height={height}
      innerElementType={ScrollableSVG}
      itemCount={data.height}
      itemData={itemData}
      itemSize={itemHeight}
      width={width}
    >
      {ItemRenderer}
    </List>
  );
});

export default FlameGraph;
