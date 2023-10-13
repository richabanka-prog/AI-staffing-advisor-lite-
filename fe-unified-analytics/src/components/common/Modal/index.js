import React, { useRef } from "react";

import { ModalContainer, ModalDialog, ModalContent } from "./styles";

import useOnClickOutside from "../../../utils/useOnClickOutside";
import useLockScroll from "../../../utils/useLockScroll";

const Modal = ({
  className,
  position = "right",
  children,
  onClose,
  modalDialogStyle = {},
  modalContentStyle = {}
}) => {
  const modalRef = useRef(null);
  useLockScroll();
  useOnClickOutside(modalRef, onClose);

  return (
    <ModalContainer className={className}>
      <ModalDialog position={position} style={modalDialogStyle}>
        <ModalContent ref={modalRef} position={position} style={modalContentStyle}>
          {children}
        </ModalContent>
      </ModalDialog>
    </ModalContainer>
  );
};

export default Modal;
