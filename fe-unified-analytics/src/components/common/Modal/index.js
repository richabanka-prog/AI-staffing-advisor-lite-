import React, { useRef } from 'react';

import { ModalContainer, ModalDialog, ModalContent } from './styles';

import useOnClickOutside from '../../../utils/useOnClickOutside';
import useLockScroll from '../../../utils/useLockScroll';

const Modal = ({
  className, position = "right", children, onClose,
}) => {
  const modalRef = useRef(null);
  useLockScroll();
  useOnClickOutside(modalRef, onClose);

  return (
    <ModalContainer className={className}>
      <ModalDialog position={position}>
        <ModalContent ref={modalRef} position={position}>
          {children}
        </ModalContent>
      </ModalDialog>
    </ModalContainer>
  );
};

export default Modal;
