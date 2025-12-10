import type { ChartNode, RawData } from './types';

import React, { forwardRef, useImperativeHandle, useMemo, useRef } from 'react';
import FlameGraph from './FlameGraph';
import { transformChartData } from './utils';

type Props = {
  data: RawData;
  height: number;
  width: number;
  onChange?: (chartNode: ChartNode, uid: any) => void;
};

export type FlameGraphProcessorHandle = {
  focusNode: (uid: any) => void;
};

// Wrapper component responsible for converting raw chart data into the format required by FlameGraph.
// Doing this conversion as a separate component has two benefits:
// 1) It simplifies FlameGraph (slightly)
// 2) It allows React's async rendering mode to more easily split up the work if this conversion is slow.
const FlameGraphProcessor = forwardRef<FlameGraphProcessorHandle, Props>(
  function FlameGraphProcessor({ data: rawData, ...rest }: Props, ref) {
    const flameGraphRef = useRef<any>(null);

    // Convert raw chart data to the format required by the flame graph.
    // Memoize for performance.
    const chartData = useMemo(
      () => transformChartData(rawData),
      [rawData]
    );

    useImperativeHandle(ref, () => ({
      focusNode(uid: any) {
        if (flameGraphRef.current) {
          flameGraphRef.current.focusNode(uid);
        }
      }
    }), []);

    return (
      <FlameGraph ref={flameGraphRef} data={chartData} {...rest} />
    );
  }
);

export default FlameGraphProcessor;
