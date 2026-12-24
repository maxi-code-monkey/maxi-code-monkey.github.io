import React, { useId, useLayoutEffect, useRef } from 'react';
import { Box, Link, Typography } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import { groupStack } from '../../constants/tech-groups';
import { staggerDelay } from '../../utils/animations';
import { useInView } from '../../utils/useInView';
import Pill from '../Pill';

import { ExperienceCardProps } from './types';
import { styles } from './styles';

const ExperienceCard = ({
  description,
  employer,
  fromYear,
  position,
  stack,
  toYear,
  url,
  isOpen,
  onToggle,
  index = 0,
}: ExperienceCardProps) => {
  const [cardRef, isVisible] = useInView<HTMLDivElement>();
  const panelId = useId();

  // Opening a card closes the one above it, which can push this one off screen.
  const wasOpen = useRef(isOpen);
  useLayoutEffect(() => {
    if (isOpen && !wasOpen.current) cardRef.current?.scrollIntoView?.({ block: 'nearest' });
    wasOpen.current = isOpen;
  }, [isOpen, cardRef]);

  return (
    <Box
      ref={cardRef}
      className={`experience-card${isVisible ? ' visible' : ''}${isOpen ? ' open' : ''}`}
      style={{ '--entrance-delay': staggerDelay(index) } as React.CSSProperties}
      sx={styles.card}
    >
      <Typography variant="h3" sx={styles.heading}>
        <Box
          component="button"
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          sx={styles.toggle}
        >
          <Box component="span" sx={styles.title}>
            <Box component="span" className="employer" sx={styles.employer}>
              {employer}
            </Box>
            <Box component="span" className="position" sx={styles.position}>
              {position}
            </Box>
          </Box>
          <Box component="span" sx={styles.years}>
            {fromYear} – {toYear}
            <ExpandMoreIcon className="chevron" sx={styles.chevron} />
          </Box>
        </Box>
      </Typography>
      <Box id={panelId} className="panel" sx={isOpen ? styles.panelOpen : styles.panel}>
        <Box sx={styles.panelClip}>
          <Box sx={styles.panelContent}>
            <Box sx={styles.description}>
              {description.map((paragraph) => (
                <Typography key={paragraph} sx={styles.paragraph} variant="body1">
                  {paragraph}
                </Typography>
              ))}
              {url && (
                <Link
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${employer} (opens in a new tab)`}
                  sx={styles.link}
                >
                  Visit {employer}
                  <ArrowOutwardIcon sx={styles.linkIcon} />
                </Link>
              )}
            </Box>
            <Box component="dl" sx={styles.stack}>
              {groupStack(stack).map(({ label, items }) => (
                <Box key={label}>
                  <Box component="dt" sx={styles.stackLabel}>
                    {label}
                  </Box>
                  <Box component="dd" sx={styles.stackItems}>
                    {items.map((tech) => (
                      <Pill label={tech} key={tech} />
                    ))}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default ExperienceCard;
