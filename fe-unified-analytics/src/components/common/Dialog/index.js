import React from 'react';

import { DialogContainer, Header, Title } from './styles'

import Icon from '../Icon'

const Dialog = ({ title, children, onClose, dialogContainerStyle = {} }) => {
  return (
    <DialogContainer style={dialogContainerStyle}>
      <Header>
        <Title>{title}</Title>
        <Icon name="close" width="14" height="14" style={{ cursor: 'pointer' }} onClick={onClose} />
      </Header>
      {children}
    </DialogContainer>
  );
}

export default Dialog;