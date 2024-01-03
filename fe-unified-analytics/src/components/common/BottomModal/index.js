import React, { useRef } from "react";

import {
  StyledBackdrop,
  StyledModalContainer,
  StyledModalContent,
  HeaderBar,
  BottomBar,
  HeaderBarContainer,
  BottomBarContainer,
} from "./styles"

import useOnClickOutside from "../../../utils/useOnClickOutside";

const BottomModal = ({ isOpen, onClose, children, style }) => {
  return (
    <>
      <StyledModalContainer isOpen={isOpen} style={style}>
        <StyledModalContent>
          <HeaderBarContainer>
            <HeaderBar></HeaderBar>
          </HeaderBarContainer>
          {children}
          <BottomBarContainer>
            <BottomBar></BottomBar>
          </BottomBarContainer>
        </StyledModalContent>
      </StyledModalContainer>
      {/* Backdrop */}
      {isOpen && <StyledBackdrop onClick={onClose} />}
    </>
  );
};

export default BottomModal;
