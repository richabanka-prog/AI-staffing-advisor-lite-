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
// Max attempts to find the target node before giving up (target may still be
// loading when the param arrives). ~ MAX_FIND_ATTEMPTS frames ≈ a few hundred ms.
const MAX_FIND_ATTEMPTS = 60;

export const useScrollHighlight = ({ ready = true } = {}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const targetId = searchParams.get(HIGHLIGHT_PARAM);
  const targetsRef = useRef({});
  const [highlightedId, setHighlightedId] = useState(null);
  // Track which highlight request we've already handled so a single ?highlight=
  // value fires once — but a NEW value (or the same target requested again after
  // the param was cleared) re-arms automatically because handledIdRef !== targetId.
  const handledIdRef = useRef(null);

  const registerTarget = (id) => (node) => {
    if (node) {
      targetsRef.current[id] = node;
    } else {
      delete targetsRef.current[id];
    }
  };

  useEffect(() => {
    // Re-arm on every new highlight request; ignore once we've handled this exact id.
    if (!targetId || !ready || handledIdRef.current === targetId) return;

    let rafId = null;
    let attempts = 0;

    // Poll across frames until the target node is registered (it may mount after
    // the param arrives, e.g. data still loading). Only then scroll + clear the
    // param — so a still-loading widget never misses its highlight.
    const tryApply = () => {
      const node = targetsRef.current[targetId];
      if (!node) {
        if (attempts++ < MAX_FIND_ATTEMPTS) {
          rafId = requestAnimationFrame(tryApply);
        }
        return;
      }

      handledIdRef.current = targetId;

      const scrollParent = findScrollParent(node);
      const targetRect = node.getBoundingClientRect();
      const parentRect = scrollParent.getBoundingClientRect();
      const delta = targetRect.top - parentRect.top;
      const nextTop = Math.max(0, scrollParent.scrollTop + delta - SCROLL_TOP_OFFSET);
      scrollParent.scrollTo({ top: nextTop, behavior: "smooth" });

      setHighlightedId(targetId);

      // Clear the URL param only AFTER we've found the target and scrolled, so a
      // not-yet-mounted widget doesn't lose its highlight on first arrival.
      // Use the FUNCTIONAL updater (not a captured `searchParams` snapshot): the clear
      // is deferred across frames, and basing it on a stale snapshot would resurrect
      // params that another effect (e.g. the Orders seed) already stripped meanwhile.
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete(HIGHLIGHT_PARAM);
          return next;
        },
        { replace: true }
      );

      // Not captured for cleanup on purpose — we want the highlight to fade even if
      // the effect re-runs after we strip the param (setSearchParams → re-render).
      setTimeout(() => setHighlightedId(null), HIGHLIGHT_DURATION_MS);
    };

    rafId = requestAnimationFrame(tryApply);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      // The fade timeout is intentionally not cancelled here (see note above).
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetId, ready]);

  return { registerTarget, highlightedId };
};
