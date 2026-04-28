import styled from "styled-components";

export const OptionsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.1rem;
  flex-shrink: 0;
  visibility: ${(props) => (props.isActive ? "visible" : "hidden")};

  ${(props) =>
    !props.isActive &&
    `
    img {
      filter: brightness(1.8) contrast(0.9) saturate(0.6);
    }
  `}
`;

export const ThContainer = styled.div`
  display: flex;
  align-items: center;
  font-size: 0.9rem;
  font-weight: 500;
  color: #374151;
  padding: 24px 12px;
  position: ${(props) => (props.isPinned ? "sticky" : "relative")};
  white-space: nowrap;
  min-height: 3rem;
  gap: 4px;
  justify-content: ${(props) => (props.align === "right" ? "flex-end" : "flex-start")};

  &:hover ${OptionsContainer} {
    visibility: visible;
  }

  .OptionsPosition {
    position: absolute;
    top: 3rem;
    right: -5.5rem;
    z-index: 2;
  }

  .lastHeaderColumn {
    right: 0.5rem;
  }
`;
export const HeaderContainer = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const ImageContainer = styled.div`
  cursor: pointer;
  padding: 0.3rem;
  border-radius: 0.2rem;
  flex-shrink: 0;
  min-width: 1.5rem;
  min-height: 1.5rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transform: ${(props) => (props.sort === "asc" ? "rotate(180deg)" : "rotate(0deg)")};
`;
