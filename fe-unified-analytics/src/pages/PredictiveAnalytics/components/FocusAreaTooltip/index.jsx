import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "../../../../components/common/Icon";
import {
  TooltipTrigger,
  TooltipPanel,
  TooltipArrow,
  TooltipTitleRow,
  TooltipTitle,
  TooltipDescription,
} from "./styles";
import { Typography } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
const GAP = 8;

const FocusAreaTooltip = ({ title, description, children }) => {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef(null);

  const show = useCallback(() => {
    if (triggerRef.current && (title || description)) {
      const rect = triggerRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + GAP,
        left: rect.left + rect.width / 2,
      });
    }
    setVisible(true);
  }, [title, description]);

  const hide = useCallback(() => setVisible(false), []);

  useEffect(() => {
    if (!title && !description) setVisible(false);
  }, [title, description]);

  if (!title && !description) {
    return <>{children}</>;
  }

  const tooltipContent =
    visible &&
    typeof document !== "undefined" &&
    createPortal(
      <div
        style={{
          position: "fixed",
          left: position.left,
          top: position.top,
          transform: "translate(-50%, 0)",
          zIndex: 9999,
          pointerEvents: "none",
          maxWidth: 262,
        }}
      >
        <TooltipArrow />
        <TooltipPanel>
          <TooltipTitleRow>
            <InfoOutlinedIcon sx={{ color: "icon.dark", fontSize: 14 }} />
            <Typography variant="body2Medium" color="text.dark">
              {title}
            </Typography>
          </TooltipTitleRow>
          {description && (
            <Typography variant="captionRegular" color="text.dark">
              {description}
            </Typography>
          )}
        </TooltipPanel>
      </div>,
      document.body,
    );

  return (
    <>
      <TooltipTrigger
        ref={triggerRef}
        onMouseEnter={show}
        onMouseLeave={hide}
        onClick={hide}
        onBlur={hide}
      >
        {children}
      </TooltipTrigger>
      {tooltipContent}
    </>
  );
};

export default FocusAreaTooltip;
