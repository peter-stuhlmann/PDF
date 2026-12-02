import React from 'react';
import {Composition} from 'remotion';
import {FPS, HEIGHT, WIDTH} from './theme';
import {Video, totalFrames} from './Video';

export const RemotionRoot: React.FC = () => (
  <Composition id="GA4Setup" component={Video} durationInFrames={totalFrames()} fps={FPS} width={WIDTH} height={HEIGHT} />
);
