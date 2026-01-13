import type { ItemData } from './types';

import React, { memo } from 'react';
import LabeledRect from './LabeledRect';
import { minWidthToDisplay } from './constants';

type Props = {
  data: ItemData;
  index: number;
  style: React.CSSProperties;
};

// Use memo to avoid rendering more than once per row.
// This isn't always important,
// But in this case it is because these rows are somewhat expensive.
function ItemRenderer({ data: itemData, index, style }: Props) {
  const {
    data,
    disableDefaultTooltips,
    focusedNode,
    handleMouseEnter,
    handleMouseLeave,
    handleMouseMove,
    itemHeight,
    scale,
  } = itemData;

  const uids = data.levels[index];
  const focusedNodeLeft = scale(focusedNode.left);
  const focusedNodeWidth = scale(focusedNode.width);

  // List items are absolutely positioned using the CSS "top" attribute.
  // The "left" value will always be 0.
  // Since height is fixed, and width is based on the node's duration,
  // We can ignore those values as well.
  const top = parseInt(String(style.top || 0), 10);

  return uids.map((uid) => {
    const node = data.nodes[uid];
    const nodeLeft = scale(node.left);
    const nodeWidth = scale(node.width);

    // Filter out nodes that are too small to see or click.
    // This also helps render large trees faster.
    if (nodeWidth < minWidthToDisplay) {
      return null;
    }

    // Filter out nodes that are outside of the horizontal window.
    if (
      nodeLeft + nodeWidth < focusedNodeLeft ||
      nodeLeft > focusedNodeLeft + focusedNodeWidth
    ) {
      return null;
    }

    return (
      <LabeledRect
        backgroundColor={node.backgroundColor}
        color={node.color}
        disableDefaultTooltips={disableDefaultTooltips}
        height={itemHeight}
        isDimmed={index < focusedNode.depth}
        key={uid}
        label={node.name}
        onClick={() => itemData.focusNode(uid)}
        onMouseEnter={(event) => handleMouseEnter(event, node.source)}
        onMouseLeave={(event) => handleMouseLeave(event, node.source)}
        onMouseMove={(event) => handleMouseMove(event, node.source)}
        tooltip={node.tooltip}
        width={nodeWidth}
        x={nodeLeft - focusedNodeLeft}
        y={top}
      />
    );
  });
}

export default memo(ItemRenderer);
