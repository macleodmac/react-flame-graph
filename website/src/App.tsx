import { Fragment } from 'react';
import AutoSizedFlameGraph from './AutoSizedFlameGraph';
import ChartDataLoader from './ChartDataLoader';
import CodeBlock from './CodeBlock';

import EXAMPLE_CODE from './code/example-code.js?raw';
import EXAMPLE_DATA from './code/example-data.js?raw';
import EXAMPLE_INSTALLATION from './code/example-installation.js?raw';
import EXAMPLE_TOOLTIP_CODE from './code/example-tooltip-code.js?raw';
import EXAMPLE_FULLPAGE from './code/example-fullpage.js?raw';

const simpleData = {
  name: 'foo',
  value: 5,
  children: [
    {
      name: 'custom tooltip',
      value: 1,
      tooltip: 'Custom tooltip shown on hover',
    },
    {
      name: 'custom background color',
      value: 3,
      backgroundColor: '#35f',
      color: '#fff',
      children: [
        {
          name: 'leaf',
          value: 2,
        },
      ],
    },
  ],
};

export default function App() {
  return (
    <Fragment>
      <h1>
        <a href="https://github.com/bvaughn/react-flame-graph">
          react-flame-graph
        </a>
      </h1>
      <p>A React component for visualizing profiling data.</p>
      <h2>Demo</h2>
      <p>
        Click a row in the chart below to zoom in or out. Scroll up or down to
        see more of the chart.
      </p>
      <ChartDataLoader height={240} url="/live.json" />
      <h2>Installation</h2>
      <CodeBlock value={EXAMPLE_INSTALLATION} />
      <h2>Usage</h2>
      <p>Creating a flame graph can be simple!</p>
      <p>
        First, define the data. Flame graphs are just a tree of "nodes". Each
        node must have a <code>name</code> (string) and a <code>value</code>{' '}
        (number). Descendants should be nested within a <code>children</code>{' '}
        array.
      </p>
      <p>
        Optionally, nodes may define a custom tooltip (string),{' '}
        <code>color</code> (string), and <code>backgroundColor</code> (string).
      </p>
      <CodeBlock value={EXAMPLE_DATA} />
      <p>
        Next, pass the data to the <code>FlameGraph</code> component, along with
        a width and height. You can also provide an <code>onChange</code>{' '}
        callback to be notified when a new node is selected.
      </p>
      <CodeBlock value={EXAMPLE_CODE} />
      <p>The example data above will display the following flame graph:</p>
      <AutoSizedFlameGraph data={simpleData} height={105} disableScroll />
      <h2>Custom span height</h2>
      <p>
        You can customize the height of each row/span in the flame graph by
        passing the <code>itemHeight</code> prop. The default height is 20px.
        This is useful for adjusting the visual density of the graph.
      </p>
      <CodeBlock
        value={`<FlameGraph
  data={data}
  height={600}
  width={800}
  itemHeight={30}  // Custom height in pixels
  onChange={handleChange}
/>`}
      />
      <h2>Custom tooltips</h2>
      <p>
        Custom tooltips can be implemented by passing <code>onMouseOver</code>,{' '}
        <code>onMouseOut</code>, and <code>onMouseMOve</code> props to the
        flamegraph component. These props should be defined as functions which
        receive the mouse event as the first parameter and the related node as
        the second parameter. It is also advised to set{' '}
        <code>disableDefaultTooltips</code> when providing your own tooltips.
      </p>
      <CodeBlock value={EXAMPLE_TOOLTIP_CODE} />
      <p>Here is an example of a basic tooltip:</p>
      <AutoSizedFlameGraph
        data={simpleData}
        disableDefaultTooltips={true}
        height={105}
        disableScroll
        enableTooltips={true}
      />
      <h2>Full Page Example</h2>
      <p>
        For a production application, you might want a full-page profiling
        viewer with controls, search, and detailed node information. Here's how
        you can build one using <code>react-virtualized-auto-sizer</code> to
        make the chart fill the available space.
      </p>
      <CodeBlock value={EXAMPLE_FULLPAGE} />
      <p>
        Click below to see a live full-page example with realistic profiling
        data, including an interactive span height control:
      </p>
      <p>
        <a
          href="/full-page-example.html"
          target="_blank"
          style={{
            display: 'inline-block',
            padding: '12px 24px',
            backgroundColor: '#3b82f6',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: '6px',
            fontWeight: '500',
          }}
        >
          Open Full Page Example →
        </a>
      </p>
    </Fragment>
  );
}
