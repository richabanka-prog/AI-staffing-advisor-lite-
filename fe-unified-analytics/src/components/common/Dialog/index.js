import React from 'react';

import { DialogContainer, Header, Title } from './styles'

import Icon from '../Icon'

const Dialog = ({ title, children, onClose }) => {
  return (
    <DialogContainer>
      <Header>
        <Title>{title}</Title>
        <Icon name="close" width="12" height="12" style={{ cursor: 'pointer' }} onClick={onClose} />
      </Header>
      {children}
    </DialogContainer>
  );
}

export default Dialog;