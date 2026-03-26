import React, { useCallback, useEffect, useState } from "react";

import { TooltipContainer, TooltipContent, TooltipTarget, Box, ValueText } from "./styles";

const TextWithTooltip = ({ value, tooltipText = value, position = "top" }) => {
  const [isHovering, toggleHovering] = useState(false);

  const showTooltip = useCallback(() => {
    toggleHovering(true);
  }, []);

  const hideTooltip = useCallback(() => {
    toggleHovering(false);
  }, []);

  useEffect(() => {
    if (!value) {
      toggleHovering(false);
    }
  }, [value]);

  if (value) {
    return (
      <TooltipContainer>
        <TooltipTarget
          role="none"
          onMouseEnter={showTooltip}
          onMouseLeave={hideTooltip}
          onClick={hideTooltip}
          onBlur={hideTooltip}
        >
          <ValueText>{value}</ValueText>
        </TooltipTarget>
        {isHovering && (
          <TooltipContent className={`content-${position}`}>
            <Box className={`box-${position}`} dangerouslySetInnerHTML={{ __html: tooltipText }} />
          </TooltipContent>
        )}
      </TooltipContainer>
    );
  }
  return value;
};

export default TextWithTooltip;
