import React, { useCallback, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { InfoPopupContainer, PopupContainer, TextContainer, Arrow } from "./styles";

import Icon from "../Icon";

const POPUP_TOP_OFFSET = 8;

const InfoPopup = ({ text, icon = "info", className, ...props }) => {
  const [isHovering, setIsHovering] = useState(false);
  const [targetRect, setTargetRect] = useState(null);
  const targetRef = useRef(null);

  const updateTargetPosition = useCallback(() => {
    if (!targetRef.current) return;
    setTargetRect(targetRef.current.getBoundingClientRect());
  }, []);

  const showPopup = useCallback(() => {
    updateTargetPosition();
    setIsHovering(true);
  }, [updateTargetPosition]);

  const hidePopup = useCallback(() => {
    setIsHovering(false);
  }, []);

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

  return (
    <InfoPopupContainer
      ref={targetRef}
      onMouseEnter={showPopup}
      onMouseLeave={hidePopup}
      onClick={hidePopup}
      onBlur={hidePopup}
      role="none"
    >
      <Icon
        name={icon}
        height="16"
        width="16"
        style={{ cursor: "pointer", paddingTop: "0.1rem" }}
        {...props}
      />
      {isHovering &&
        !!text &&
        targetRect &&
        typeof document !== "undefined" &&
        createPortal(
          <PopupContainer
            style={{
              top: targetRect.bottom + POPUP_TOP_OFFSET,
              left: targetRect.left + targetRect.width / 2,
              transform: "translateX(-50%)",
            }}
          >
            <Arrow />
            <TextContainer className={className}>
              <p>{text}</p>
            </TextContainer>
          </PopupContainer>,
          document.body
        )}
    </InfoPopupContainer>
  );
};

export default InfoPopup;
