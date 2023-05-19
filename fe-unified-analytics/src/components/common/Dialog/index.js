import React from 'react';

import { DialogContainer } from './styles'

const Dialog = ({ children }) => {
  return (
    <DialogContainer>
      {children}
    </DialogContainer>
  );
}

export default Dialog;