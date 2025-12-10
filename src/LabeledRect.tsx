import React, { MouseEventHandler } from 'react';
import { minWidthToDisplayText, textHeight } from './constants';

type Props = {
  backgroundColor: string;
  color: string;
  disableDefaultTooltips: boolean;
  height: number;
  isDimmed?: boolean;
  label: string;
  marginX?: number | string;
  marginY?: number | string;
  onClick: () => void;
  onMouseEnter: MouseEventHandler<SVGGElement>;
  onMouseLeave: MouseEventHandler<SVGGElement>;
  onMouseMove: MouseEventHandler<SVGGElement>;
  tooltip?: string;
  width: number;
  x: number;
  y: number;
};

const LabeledRect = ({
  backgroundColor,
  color,
  disableDefaultTooltips,
  height,
  isDimmed = false,
  label,
  marginX = 1,
  marginY = 1,
  onClick,
  onMouseEnter,
  onMouseLeave,
  onMouseMove,
  tooltip,
  width,
  x,
  y,
}: Props) => {
  // Parse margin values - support both number and string (e.g., "4px", "1em")
  const marginXNum =
    typeof marginX === 'number' ? marginX : parseFloat(marginX) || 4;
  const marginYNum =
    typeof marginY === 'number' ? marginY : parseFloat(marginY) || 0;
  const marginXValue = typeof marginX === 'number' ? `${marginX}px` : marginX;
  const marginYValue = typeof marginY === 'number' ? `${marginY}px` : marginY;

  // Adjust rectangle dimensions and position to create margins
  const rectWidth = Math.max(0, width - 2 * marginXNum);
  const rectHeight = Math.max(0, height - 2 * marginYNum);
  const rectX = x + marginXNum;
  const rectY = y + marginYNum;

  // Calculate available space for text after padding
  // Use padding instead of margins for more predictable sizing
  const textAreaHeight = Math.max(0, rectHeight - 2 * marginYNum);

  // Scale font size proportionally based on available vertical space
  // Base font size is 12px, scale based on available height vs original height
  const baseFontSize = 12;
  const scaleFactor = height > 0 ? Math.min(1, textAreaHeight / height) : 1;
  const fontSize = Math.max(8, baseFontSize * scaleFactor); // Minimum 8px for readability

  return (
    <g
      transform={`translate(${rectX},${rectY})`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseMove={onMouseMove}
    >
      {disableDefaultTooltips ? null : (
        <title>{tooltip != null ? tooltip : label}</title>
      )}
      <rect width={rectWidth} height={rectHeight} fill="white" />
      <rect
        width={rectWidth}
        height={rectHeight}
        fill={backgroundColor}
        onClick={onClick}
        style={{
          opacity: isDimmed ? 0.5 : 1,
          cursor: 'pointer',
        }}
      />
      {rectWidth >= minWidthToDisplayText && (
        <foreignObject
          width={rectWidth}
          height={rectHeight}
          style={{
            opacity: isDimmed ? 0.75 : 1,
            paddingLeft: rectX < 0 ? -rectX : 0,
            pointerEvents: 'none',
          }}
          y={rectHeight < textHeight ? -textHeight : 0}
        >
          <div
            style={{
              color,
              fontSize: `${fontSize}px`,
              lineHeight: `${textAreaHeight}px`,
              paddingLeft: marginXValue,
              paddingRight: marginXValue,
              paddingTop: marginYValue,
              paddingBottom: marginYValue,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              width: '100%',
              height: '100%',
              boxSizing: 'border-box',
            }}
          >
            {label}
          </div>
        </foreignObject>
      )}
    </g>
  );
};

export default LabeledRect;
