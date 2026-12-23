import React from 'react';

export function WatercolorBackdrop({ variant = 'default' }) {
  return (
    <div aria-hidden="true">
      <div className="watercolor-blob blob-indigo" />
      <div className="watercolor-blob blob-teal" />
      {variant === 'hero' && <div className="watercolor-blob blob-rose" />}
    </div>
  );
}
