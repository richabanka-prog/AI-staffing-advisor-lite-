import styled from "styled-components";

export const MaintananceContainer = styled.div`
  height: 100vh;
  width: 100vw;
  background: #FFFFFF;
  display: flex;
`
export const LeftPane = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-basis: 50%;
`
export const RightPane = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.5rem;
  padding: 0 5rem;
  flex-basis: 50%;
`
export const AlertMessage = styled.h4`
  color: #44476a;
  font-weight: 400;
  font-size: 1.5rem;
`
export const Title = styled.h1`
  font-size: 2.5rem;
  color: #31344b;
`
export const SubTitle = styled.p`
  font-size: 1.25rem;
  color: rgb(68, 71, 106);
`
