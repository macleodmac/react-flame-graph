
import React, { MouseEventHandler } from 'react';
import { minWidthToDisplayText, textHeight } from './constants';

type Props = {
  backgroundColor: string;
  color: string;
  disableDefaultTooltips: boolean;
  height: number;
  isDimmed?: boolean;
  label: string;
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
  onClick,
  onMouseEnter,
  onMouseLeave,
  onMouseMove,
  tooltip,
  width,
  x,
  y,
}: Props) => (
  <g
    transform={`translate(${x},${y})`}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
    onMouseMove={onMouseMove}
  >
    {disableDefaultTooltips ? null : (
      <title>{tooltip != null ? tooltip : label}</title>
    )}
    <rect width={width} height={height} fill="white" />
    <rect
      width={width}
      height={height}
      fill={backgroundColor}
      onClick={onClick}
      style={{
        opacity: isDimmed ? 0.5 : 1,
        cursor: 'pointer',
      }}
    />
    {width >= minWidthToDisplayText && (
      <foreignObject
        width={width}
        height={height}
        style={{
          opacity: isDimmed ? 0.75 : 1,
          paddingLeft: x < 0 ? -x : 0,
          pointerEvents: 'none',
        }}
        y={height < textHeight ? -textHeight : 0}
      >
        <div style={{
          color,
          lineHeight: `${height}px`,
          paddingLeft: '4px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>
          {label}
        </div>
      </foreignObject>
    )}
  </g>
);

export default LabeledRect;
