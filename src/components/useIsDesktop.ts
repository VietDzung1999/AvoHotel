import { useEffect, useState } from 'react';

/** Subscribe to a CSS media query. */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    setMatches(mediaQuery.matches);
    const handleChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [query]);

  return matches;
}

/** True from the sm breakpoint up, where side panels slide in from the right instead of centering. */
export function useIsDesktop() {
  return useMediaQuery('(min-width: 640px)');
}

/** True from the lg breakpoint up, where the contract panel shows both columns side by side. */
export function useIsWide() {
  return useMediaQuery('(min-width: 1024px)');
}