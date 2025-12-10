import type { ChartData, ChartNode, ItemData, RawData } from './types';

import React, {
  forwardRef,
  MouseEvent,
  useCallback,
  useImperativeHandle,
  useState,
} from 'react';
import { FixedSizeList as List } from 'react-window';
import ItemRenderer from './ItemRenderer';
import { rowHeight } from './constants';

type Props = {
  data: ChartData;
  disableDefaultTooltips?: boolean;
  height: number;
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
const getItemData = 
  (
    data: ChartData,
    disableDefaultTooltips: boolean,
    focusedNode: ChartNode,
    focusNode: (uid: any) => void,
    handleMouseEnter: (event: MouseEvent, node: RawData) => void,
    handleMouseLeave: (event: MouseEvent, node: RawData) => void,
    handleMouseMove: (event: MouseEvent, node: RawData) => void,
    width: number
  ): ItemData => ({
    data,
    disableDefaultTooltips,
    focusedNode,
    focusNode,
    handleMouseEnter,
    handleMouseLeave,
    handleMouseMove,
    scale: (value) => (value / focusedNode.width) * width,
  });

const FlameGraph = forwardRef<FlameGraphHandle, Props>(function FlameGraph(
  {
    data,
    disableDefaultTooltips,
    height,
    onChange,
    onMouseMove,
    onMouseOut,
    onMouseOver,
    width,
  },
  ref
) {
  // Select the root node by default.
  const [focusedNode, setFocusedNode] = useState(
    () => data.nodes[data.root]
  );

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
    width
  );

  return (
    <List
      height={height}
      innerElementType="svg"
      itemCount={data.height}
      itemData={itemData}
      itemSize={rowHeight}
      width={width}
    >
      {ItemRenderer}
    </List>
  );
});

export default FlameGraph;
