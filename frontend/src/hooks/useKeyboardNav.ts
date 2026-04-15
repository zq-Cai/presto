import { useEffect, useRef } from 'react';

const useKeyboardNav = (onLeft: () => void, onRight: () => void): void => {
  const onLeftRef = useRef(onLeft);
  const onRightRef = useRef(onRight);

  useEffect(() => {
    onLeftRef.current = onLeft;
    onRightRef.current = onRight;
  });

  useEffect(() => {
    const handler = (e: KeyboardEvent): void => {
      if (e.key === 'ArrowLeft') onLeftRef.current();
      else if (e.key === 'ArrowRight') onRightRef.current();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);
};

export default useKeyboardNav;
