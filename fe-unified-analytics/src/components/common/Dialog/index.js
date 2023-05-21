import React from 'react';

import { DialogContainer, Header } from './styles'

import Title from '../Title'
import Icon from '../Icon'

const Dialog = ({ title, children, onClose }) => {
  return (
    <DialogContainer>
      <Header>
        <Title text={title} />
        <Icon name="close" width="12" height="12" style={{ cursor: 'pointer' }} onClick={onClose} />
      </Header>
      {children}
    </DialogContainer>
  );
}

export default Dialog;