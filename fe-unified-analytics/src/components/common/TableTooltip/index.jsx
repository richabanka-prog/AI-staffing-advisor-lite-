import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { TooltipContainer, TooltipContent, TooltipTarget, Box } from "./styles";

const TOOLTIP_OFFSET = 5;

const getTooltipPositionStyle = (position, targetRect) => {
  if (!targetRect) return {};
  const baseStyle = {
    top: "unset",
    left: "unset",
    right: "unset",
    bottom: "unset",
    marginLeft: 0,
  };

  switch (position) {
    case "bottom":
      return {
        ...baseStyle,
        left: targetRect.left + targetRect.width / 2,
        top: targetRect.bottom + TOOLTIP_OFFSET,
        transform: "translate(-50%, 0)",
      };
    case "left":
      return {
        ...baseStyle,
        left: targetRect.left - TOOLTIP_OFFSET,
        top: targetRect.top + targetRect.height / 2,
        transform: "translate(-100%, -50%)",
      };
    case "right":
      return {
        ...baseStyle,
        left: targetRect.right + TOOLTIP_OFFSET,
        top: targetRect.top + targetRect.height / 2,
        transform: "translate(0, -50%)",
      };
    case "top":
    default:
      return {
        ...baseStyle,
        left: targetRect.left + targetRect.width / 2,
        top: targetRect.top - TOOLTIP_OFFSET,
        transform: "translate(-50%, -100%)",
      };
  }
};

const TableTooltip = ({ text, position = "top", children, tooltipStyle = {}, ...props }) => {
  const [isHovering, toggleHovering] = useState(false);
  const [targetRect, setTargetRect] = useState(null);
  const targetRef = useRef(null);

  const updateTargetPosition = useCallback(() => {
    if (!targetRef.current) return;
    setTargetRect(targetRef.current.getBoundingClientRect());
  }, []);

  const showTooltip = useCallback(() => {
    updateTargetPosition();
    toggleHovering(true);
  }, [updateTargetPosition]);

  const hideTooltip = useCallback(() => {
    toggleHovering(false);
  }, []);

  useEffect(() => {
    if (!text) {
      toggleHovering(false);
    }
  }, [text]);

  useLayoutEffect(() => {
    if (!isHovering) return undefined;
    updateTargetPosition();
    window.addEventListener("scroll", updateTargetPosition, true);
    window.addEventListener("resize", updateTargetPosition);

    return () => {
      window.removeEventListener("scroll", updateTargetPosition, true);
      window.removeEventListener("resize", updateTargetPosition);
    };
  }, [isHovering, updateTargetPosition]);

  if (!text) {
    return <>{children}</>;
  }

  return (
    <TooltipContainer {...props}>
      <TooltipTarget
        ref={targetRef}
        role="none"
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onClick={hideTooltip}
        onBlur={hideTooltip}
      >
        {children}
      </TooltipTarget>
      {isHovering &&
        targetRect &&
        typeof document !== "undefined" &&
        createPortal(
          <TooltipContent
            className={`content-${position}`}
            style={getTooltipPositionStyle(position, targetRect)}
          >
            <Box
              className={`box-${position}`}
              style={{
                ...tooltipStyle,
                "--arrowColor": tooltipStyle?.arrowColor || "#353535",
              }}
            >
              {text}
            </Box>
          </TooltipContent>,
          document.body
        )}
    </TooltipContainer>
  );
};

export default TableTooltip;
