import { MouseEvent } from 'react';

export type RawData = {
  backgroundColor?: string;
  color?: string;
  children?: Array<RawData>;
  id?: string;
  name: string;
  tooltip?: string;
  uid?: any;
  value: number;
};

export type ChartNode = {
  backgroundColor: string;
  color: string;
  depth: number;
  left: number;
  name: string;
  source: RawData;
  tooltip?: string;
  width: number;
};

export type ChartData = {
  height: number;
  levels: Array<Array<any>>;
  nodes: { [uid: string]: ChartNode };
  root: any;
};

export type ItemData = {
  data: ChartData;
  disableDefaultTooltips: boolean;
  focusedNode: ChartNode;
  focusNode: (uid: any) => void;
  handleMouseEnter: (event: MouseEvent, node: RawData) => void;
  handleMouseLeave: (event: MouseEvent, node: RawData) => void;
  handleMouseMove: (event: MouseEvent, node: RawData) => void;
  itemHeight: number;
  scale: (value: number) => number;
};
