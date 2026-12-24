import React from 'react';
import { Box } from '@mui/material';

import { startAt } from '../../utils/animations';
import { useInView } from '../../utils/useInView';
import { STAGES } from './stages';
import { styles } from './styles';

const WINDOW = { x: 4, y: 4, width: 412, height: 284, rx: 12 };
const TITLE_BAR_DOTS = [22, 38, 54];
const CIRCLE = { cx: 322, cy: 114, r: 46 };

// The page inside the window: wireframed in Design, filled in Build.
const BLOCKS = [
  { x: 28, y: 62, width: 150, height: 18, fill: 'light' },
  { x: 28, y: 90, width: 178, height: 8, fill: 'muted' },
  { x: 28, y: 106, width: 140, height: 8, fill: 'muted' },
  { x: 28, y: 134, width: 92, height: 30, fill: 'accent' },
  { x: 28, y: 196, width: 108, height: 72, fill: 'muted' },
  { x: 156, y: 196, width: 108, height: 72, fill: 'light' },
  { x: 284, y: 196, width: 108, height: 72, fill: 'accent' },
];

/** Decorative: an app goes from sketch to live, once, when it comes into view. */
const LaunchIllustration = () => {
  // Watches the labels at the bottom: once they show, a phone visitor has reached the whole
  // picture. A share of the picture itself could be out of reach on very short screens.
  const [labelsRef, isVisible] = useInView<HTMLDivElement>();

  return (
    <Box className={isVisible ? 'visible' : undefined} aria-hidden="true" sx={styles.container}>
      <svg viewBox="0 0 420 292">
        <g className="lift" style={startAt(STAGES.Launch)}>
          <rect className="surface fade" style={startAt(STAGES.Build)} {...WINDOW} />
          <rect className="sketch draw" style={startAt(STAGES.Idea)} pathLength={1} {...WINDOW} />
          <path className="sketch draw-fast" style={startAt(STAGES.Idea + 0.5)} pathLength={1} d="M4 40H416" />
          {TITLE_BAR_DOTS.map((cx, index) => (
            <circle
              key={cx}
              className="muted pop"
              style={startAt(STAGES.Idea + 0.7 + index * 0.08)}
              cx={cx}
              cy={22}
              r={4.5}
            />
          ))}
          <circle className="wire pop" style={startAt(STAGES.Design + 0.3)} {...CIRCLE} />
          <circle className="accent pop" style={startAt(STAGES.Build + 0.5)} {...CIRCLE} />
          {BLOCKS.map(({ fill, ...block }, index) => (
            <React.Fragment key={`${block.x}-${block.y}`}>
              <rect className="wire pop" style={startAt(STAGES.Design + index * 0.1)} rx={4} {...block} />
              <rect className={`${fill} grow`} style={startAt(STAGES.Build + index * 0.12)} rx={4} {...block} />
            </React.Fragment>
          ))}
          <circle className="accent ring" style={startAt(STAGES.Launch + 0.2)} cx={346} cy={22} r={5} />
          <g className="pop" style={startAt(STAGES.Launch + 0.2)}>
            <rect className="accent" x={338} y={11} width={62} height={22} rx={11} />
            <circle className="on-accent" cx={352} cy={22} r={3.5} />
            <text className="on-accent" x={361} y={26.5} fontSize={13} fontWeight={700}>
              Live
            </text>
          </g>
        </g>
      </svg>
      <Box ref={labelsRef} sx={styles.stages}>
        {Object.entries(STAGES).map(([name, start]) => (
          <Box component="span" key={name} className="stage" style={startAt(start)}>
            {name}
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default LaunchIllustration;
