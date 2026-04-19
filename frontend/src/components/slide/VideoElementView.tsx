import React from 'react';
import type { VideoElement } from '../../types/store';

interface Props {
  element: VideoElement;
}

const buildEmbedUrl = (url: string, autoPlay: boolean): string => {
  let embedUrl = url;
  if (url.includes('watch?v=')) {
    embedUrl = url.replace('watch?v=', 'embed/').replace('&', '?');
  }
  const separator = embedUrl.includes('?') ? '&' : '?';
  return autoPlay ? `${embedUrl}${separator}autoplay=1&mute=1` : embedUrl;
};

const VideoElementView = ({ element }: Props): React.ReactElement => (
  <iframe
    src={buildEmbedUrl(element.url, element.autoPlay)}
    style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
    title="Video element"
  />
);

export default VideoElementView;
