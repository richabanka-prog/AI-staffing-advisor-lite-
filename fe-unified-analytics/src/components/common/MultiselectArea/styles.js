import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.7rem;
  border: 1px solid #CED4DA;
  padding: 0.5rem;
  min-height: 5rem;
  border-radius: 0.5rem;
  width: 100%;
  cursor: pointer;
`

export const MultiselectContainer = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 0.7rem;
`
export const ContentWrapper = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.7rem;
  overflow: auto;
`
export const MultiselectItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem 0.7rem;
  border-radius: 1rem;
  background-color: #ECEFF1;
`