import styled from 'styled-components'

export const ModalContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  z-index: 1000;
  background-color: rgba(169, 175, 193, 0.7);
  overflow-y: auto;
`
export const ModalDialog = styled.div`
  display: flex;
  align-items: center;
  justify-content: ${props => props.position === "right" ? "flex-end" : "flex-start"};
  min-height: calc(100% - 60px);
`
export const ModalContent = styled.div`
  z-index: 1001;
`