import React, { useCallback, useEffect, useState } from 'react';
import { Box } from '@mui/material';

export const useVariant = (keys: string[]): [string, (k: string) => void] => {
  const read = () => {
    const v = new URLSearchParams(window.location.search).get('variant')?.toUpperCase();
    return v && keys.includes(v) ? v : keys[0];
  };
  const [variant, set] = useState(read);
  const setVariant = useCallback((k: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set('variant', k);
    window.history.replaceState(null, '', url);
    set(k);
  }, []);
  return [variant, setVariant];
};

type Props = {
  variants: { key: string; name: string }[];
  current: string;
  onChange: (k: string) => void;
};

const PrototypeSwitcher = ({ variants, current, onChange }: Props) => {
  const idx = variants.findIndex((v) => v.key === current);
  const go = useCallback(
    (d: number) => onChange(variants[(idx + d + variants.length) % variants.length].key),
    [idx, variants, onChange]
  );

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null;
      if (el && (/^(INPUT|TEXTAREA)$/.test(el.tagName) || el.isContentEditable)) return;
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [go]);

  if (process.env.NODE_ENV === 'production') return null;

  const btn = { cursor: 'pointer', px: 1, userSelect: 'none' } as const;
  return (
    <Box
      sx={{
        position: 'fixed', bottom: 16, left: '50%', transform: 'translateX(-50%)', zIndex: 2000,
        display: 'flex', alignItems: 'center', gap: 1, px: 2, py: 1, borderRadius: 99,
        background: '#fff', color: '#111', boxShadow: '0 4px 20px rgba(0,0,0,.5)', fontSize: 14, fontWeight: 600,
      }}
    >
      <Box sx={btn} onClick={() => go(-1)}>←</Box>
      <span>{current} ({variants[idx].name})</span>
      <Box sx={btn} onClick={() => go(1)}>→</Box>
    </Box>
  );
};

export default PrototypeSwitcher;
