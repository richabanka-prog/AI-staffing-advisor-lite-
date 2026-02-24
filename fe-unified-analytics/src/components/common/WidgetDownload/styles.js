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
  height: 1.8rem;
  width: 1.8rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;

  img {
      filter: invert(50%);
      opacity: 0.5;
    }

  &:hover {
    background-color: rgba(133, 133, 135, 0.1);
  }
`;
