import styled from 'styled-components';

export const DownloadContainer = styled.div`
  position: relative;

  .DownloadDropdown {
    position: absolute;
    top: 80%;
    right: 0;
    z-index: 100;

    img {
      filter: invert(100%);
    }
  }
`;

export const ThreeDotsButton = styled.div`
  cursor: pointer;
  height: 1.5rem;
  width: 1.5rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background-color: rgba(133, 133, 135, 0.1);
  }
`;
