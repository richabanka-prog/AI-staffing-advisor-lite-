import styled from "styled-components";

export const MaintenanceContainer = styled.div`
  height: 100vh;
  width: 100vw;
  background: #ffffff;
  display: flex;
  padding: 0 10vw 0 10vw;
`;
export const LeftPane = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-basis: 40%;
`;
export const RightPane = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.5rem;
  padding-left: 5rem;
  flex-basis: 60%;
`;
export const AlertMessage = styled.h4`
  color: #44476a;
  font-weight: 400;
  font-size: 1.5rem;
`;
export const Title = styled.h1`
  font-size: 3rem;
  color: #31344b;
  font-weight: 800;
  line-height: 1.1;
`;
export const SubTitle = styled.p`
  font-size: 1.25rem;
  color: rgb(68, 71, 106);
  line-height: 1.5;
`;
