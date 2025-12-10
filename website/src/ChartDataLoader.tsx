import { useEffect, useState } from 'react';
import AutoSizedFlameGraph from './AutoSizedFlameGraph';

import styles from './ChartDataLoader.module.css';

type Props = {
  height: number;
  url: string;
};

export default function ChartDataLoader({ height, url }: Props) {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch(url)
      .then(response => response.json())
      .then(data => {
        setData(data);
      });
  }, [url]);

  if (data === null) {
    return <p className={styles.loading}>Loading chart data...</p>;
  }

  return <AutoSizedFlameGraph data={data} height={height} />;
}
