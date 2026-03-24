import styled from "styled-components";

export const UpdatesContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.isEmpty ? "0" : "1.5rem")};
  padding: 1rem 1.5rem;
  background: #ffffff;
  height: 100%;
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const DownloadContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Badge = styled.span`
  background-color: #e2e8f0;
  padding: 0.3rem 0.6rem;
  border-radius: 0.8rem;
  font-size: 0.8rem;
  font-weight: 500;
  color: #3d4759;
`;
export const AiBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.8rem;
  font-weight: 400;
  font-style: italic;
  color: #4a5568;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
`;
export const UpdateItem = styled.div`
  display: flex;
  gap: 0.8rem;
  align-items: flex-start;
  padding: 1rem 0;
  border-bottom: 1px solid #e2e8f0;

  img {
    margin-top: 0.2rem;
  }

  &:last-child {
    border-bottom: none;
  }
`;
export const UpdateContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
export const UpdateTitle = styled.div`
  color: #3d4759;
  font-size: 1rem;
  font-weight: 500;
`;
export const UpdateDescription = styled.div`
  color: #3d4759;
  font-size: 0.9rem;
  font-weight: 400;
`;
