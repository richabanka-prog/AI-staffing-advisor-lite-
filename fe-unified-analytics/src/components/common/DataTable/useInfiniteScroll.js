import { useState, useEffect, useCallback, useMemo } from 'react';

const useInfiniteScroll = ({
  data = [],
  enabled = false,
  containerRef,
  initialRows = 50,
  rowsPerLoad = 25,
  threshold = 200,
}) => {
  const [visibleCount, setVisibleCount] = useState(initialRows);

  useEffect(() => {
    if (enabled) {
      setVisibleCount(initialRows);
    }
  }, [data, enabled, initialRows]);

  const loadMore = useCallback(() => {
    setVisibleCount(prev => Math.min(prev + rowsPerLoad, data.length));
  }, [data.length, rowsPerLoad]);

  useEffect(() => {
    if (!enabled || !containerRef?.current) return;

    const container = containerRef.current;
    
    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      if (scrollHeight - scrollTop - clientHeight < threshold) {
        loadMore();
      }
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [enabled, containerRef, threshold, loadMore]);

  const visibleData = useMemo(() => {
    return enabled ? data.slice(0, visibleCount) : data;
  }, [data, visibleCount, enabled]);

  return {
    visibleData,
    hasMore: enabled && visibleCount < data.length,
    reset: () => setVisibleCount(initialRows),
  };
};

export default useInfiniteScroll;
