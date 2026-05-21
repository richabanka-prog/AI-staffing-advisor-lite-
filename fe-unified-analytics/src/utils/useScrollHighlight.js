import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
  HIGHLIGHT_PARAM,
  HIGHLIGHT_DURATION_MS,
} from "../pages/PredictiveAnalytics/pages/Analytics/scrollTargets";

// Walk up from `node` until we find the nearest ancestor that actually
// overflows (i.e. has overflow-y: auto/scroll AND has content taller than
// itself). Falls back to documentElement when nothing scrollable is found.
const findScrollParent = (node) => {
  let el = node?.parentElement;
  while (el && el !== document.body) {
    const { overflowY, overflow } = window.getComputedStyle(el);
    const canScroll =
      /(auto|scroll|overlay)/.test(overflowY) || /(auto|scroll|overlay)/.test(overflow);
    if (canScroll && el.scrollHeight > el.clientHeight) return el;
    el = el.parentElement;
  }
  return document.scrollingElement || document.documentElement;
};

const SCROLL_TOP_OFFSET = 16; // breathing room above the target

/**
 * Hook that reads `?highlight=<targetId>` from the URL and, when the matching
 * target mounts and `ready` is true, scrolls ONLY the nearest scrollable
 * ancestor (not the document) and toggles a `data-highlighted` attribute for
 * HIGHLIGHT_DURATION_MS. Clears the param after applying.
 *
 * Why scroll the nearest scrollable ancestor instead of `scrollIntoView`?
 * `scrollIntoView` recursively scrolls every scrollable ancestor including the
 * document, which would push the PA page header off-screen. By scrolling only
 * the inner content container we keep the global page chrome stationary.
 *
 * Usage:
 *   const { registerTarget, highlightedId } = useScrollHighlight({ ready: !isLoading });
 *   <HighlightTarget ref={registerTarget(SCROLL_TARGETS.X)} data-highlighted={highlightedId === SCROLL_TARGETS.X || undefined}>
 */
export const useScrollHighlight = ({ ready = true } = {}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const targetId = searchParams.get(HIGHLIGHT_PARAM);
  const targetsRef = useRef({});
  const [highlightedId, setHighlightedId] = useState(null);
  const appliedRef = useRef(false);

  const registerTarget = (id) => (node) => {
    if (node) {
      targetsRef.current[id] = node;
    } else {
      delete targetsRef.current[id];
    }
  };

  useEffect(() => {
    if (!targetId || !ready || appliedRef.current) return;
    const node = targetsRef.current[targetId];
    if (!node) return;

    appliedRef.current = true;
    // Wait one frame so layout settles before measuring.
    const raf = requestAnimationFrame(() => {
      const scrollParent = findScrollParent(node);
      const targetRect = node.getBoundingClientRect();
      const parentRect = scrollParent.getBoundingClientRect();
      // Offset from parent's current scrollTop to the target's top edge.
      const delta = targetRect.top - parentRect.top;
      const nextTop = Math.max(0, scrollParent.scrollTop + delta - SCROLL_TOP_OFFSET);
      scrollParent.scrollTo({ top: nextTop, behavior: "smooth" });

      setHighlightedId(targetId);

      // Clear the URL param so a manual refresh doesn't re-highlight.
      const next = new URLSearchParams(searchParams);
      next.delete(HIGHLIGHT_PARAM);
      setSearchParams(next, { replace: true });
    });

    const timer = setTimeout(() => {
      setHighlightedId(null);
    }, HIGHLIGHT_DURATION_MS);

    return () => {
      cancelAnimationFrame(raf);
      // Do NOT clear the timer on cleanup — we want the highlight to fade
      // even if the effect re-runs (e.g. after we strip the URL param and
      // setSearchParams triggers a re-render).
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetId, ready]);

  return { registerTarget, highlightedId };
};
