import React from 'react';
import { Box } from '@mui/material';

import type { ScreenRecording } from '../../constants/personal-projects';
import { styles } from '../Screenshot/styles';

interface Props {
  video: ScreenRecording;
  onPlay: React.ReactEventHandler<HTMLVideoElement>;
}

/** A silent recording in the place of a screenshot. It waits for the visitor to press play. */
const ScreenVideo = ({ video, onPlay }: Props) => (
  <Box
    component="video"
    // Safari on iPhone shows nothing before playing, unless it is sent to a moment of the video.
    src={`${video.src}#t=0.001`}
    aria-label={video.description}
    controls
    loop
    muted
    playsInline
    preload="metadata"
    onPlay={onPlay}
    sx={styles.frame}
  />
);

export default ScreenVideo;
