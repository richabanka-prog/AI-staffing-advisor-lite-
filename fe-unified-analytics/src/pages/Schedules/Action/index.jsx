import React, { useRef, useState, useCallback, useLayoutEffect } from "react";
import { createPortal } from "react-dom";

import { ActionContainer, IconContainer, OptionsListContainer, Option } from "./styles";

import Icon from "../../../components/common/Icon";

import useOnClickOutside from "../../../utils/useOnClickOutside";

const OPTIONS = [
  { title: "Edit", icon: "edit" },
  { title: "Delete", icon: "delete" },
];

const Action = ({ onSelect }) => {
  const [isOptionsOpen, toggleOptions] = useState(false);
  const [targetRect, setTargetRect] = useState(null);
  const targetRef = useRef(null);
  const optionsRef = useRef(null);

  const updateTargetPosition = useCallback(() => {
    if (!targetRef.current) return;
    setTargetRect(targetRef.current.getBoundingClientRect());
  }, []);

  const showPopup = useCallback(() => {
    updateTargetPosition();
    toggleOptions(true);
  }, [updateTargetPosition]);

  const hidePopup = useCallback(() => {
    toggleOptions(false);
  }, []);

  useLayoutEffect(() => {
    if (!isOptionsOpen) return undefined;
    updateTargetPosition();
    window.addEventListener("scroll", updateTargetPosition, true);
    window.addEventListener("resize", updateTargetPosition);

    return () => {
      window.removeEventListener("scroll", updateTargetPosition, true);
      window.removeEventListener("resize", updateTargetPosition);
    };
  }, [isOptionsOpen, updateTargetPosition]);

  useOnClickOutside(targetRef, () => {
    hidePopup();
  });

  return (
    <ActionContainer ref={targetRef}>
      <IconContainer
        onClick={(e) => {
          e.stopPropagation();
          showPopup();
        }}
      >
        <Icon name="three-dots" alt="options" onClick={showPopup} height="12" width="16" />
        {isOptionsOpen &&
          targetRect &&
          typeof document !== "undefined" &&
          createPortal(
            <OptionsListContainer
              style={{
                top: targetRect.bottom,
                left: targetRect.left,
                transform: "translateX(0)",
              }}
            >
              {!!OPTIONS.length &&
                OPTIONS.map((option) => (
                  <Option
                    key={option.title}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(option);
                    }}
                    icon={!!option.icon}
                  >
                    {!!option.icon && <Icon name={option.icon} height="14" width="14" />}
                    {option.title || ""}
                  </Option>
                ))}
            </OptionsListContainer>,
            document.body
          )}
      </IconContainer>
    </ActionContainer>
  );
};

export default Action;
