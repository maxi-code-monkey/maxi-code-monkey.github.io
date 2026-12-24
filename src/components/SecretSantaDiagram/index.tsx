import React, { useId } from 'react';
import { Box } from '@mui/material';

import { Arrangement, NODE_HEIGHT, tall, wide } from './arrangements';
import { styles } from './styles';

const DESCRIPTION =
  'Architecture: the browser calls the API, which checks who is asking through Google sign-in and calls the services. The services hold the rules and secrecy, and are the only part that talks to Postgres, Gmail and link previews.';

const Drawing = ({ viewBox, nodes, arrows }: Arrangement) => {
  // Both drawings are in the page at once, so each needs its own arrowhead.
  const arrowhead = `arrowhead-${useId()}`;

  return (
    <svg viewBox={viewBox}>
      <defs>
        <marker
          id={arrowhead}
          viewBox="0 0 8 8"
          refX="6"
          refY="4"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path className="arrowhead" d="M0 0L8 4L0 8Z" />
        </marker>
      </defs>
      {arrows.map((path) => (
        <path key={path} className="arrow" d={path} markerEnd={`url(#${arrowhead})`} />
      ))}
      {nodes.map(({ x, y, width, title, detail, main }) => (
        <g key={title} className={main ? 'main' : undefined}>
          <rect x={x} y={y} width={width} height={NODE_HEIGHT} rx={8} />
          <text x={x + width / 2} y={y + (detail ? 20 : 28)}>
            {title}
          </text>
          {detail && (
            <text className="detail" x={x + width / 2} y={y + 37}>
              {detail}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
};

/** Secret Santa's architecture: left to right, or top to bottom on phones. */
const SecretSantaDiagram = () => (
  <Box role="img" aria-label={DESCRIPTION} sx={styles.diagram}>
    <Box sx={styles.wide}>
      <Drawing {...wide} />
    </Box>
    <Box sx={styles.tall}>
      <Drawing {...tall} />
    </Box>
  </Box>
);

export default SecretSantaDiagram;
