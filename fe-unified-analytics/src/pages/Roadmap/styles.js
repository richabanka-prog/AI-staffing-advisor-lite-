import styled from "styled-components"

export const RoadmapContainer = styled.div`
   display: flex;
   padding: ${({ setPadding }) => setPadding ? "20px" : "0px"};
   height: 100vh;
   width: 100vw;
   justify-content: center;
`

export const ContentContainer = styled.div`
   display: flex;
   flex-direction: column;
   gap: 24px;
   height: 100%;
   width: 100%;
   overflow-y: auto;
   padding-bottom: 100px;
   align-items: center;
   padding-right: 80px;
   /* justify-content: center; */
`

export const EmptyStateContainer = styled.div`
   display: flex;
   justify-content: center;
   align-items: center;
   flex-direction: column;
   height: 100%;
   width: 100%;
   gap: 24px;
`

export const EmptyStateTextContainer = styled.div`
   display: flex;
   flex-direction: column;
   gap: 8px;
`

export const EmptyStateHeader = styled.span`
   color: #374151;
   text-align: center;
   font-size: 16px;
   font-weight: 600;
   line-height: 24px;
`  

export const EmptyStateText = styled.span`
   color: #374151;
   text-align: center;
   font-size: 14px;
   font-weight: 400;
   line-height: 20px;
   width: 318px;
   text-wrap: balance;
`

export const IframeContainer = styled.div`
   display: flex;
   justify-content: center;
   height: 100%;
   width: 100%;
   overflow: auto;

   iframe {
      width: 1440px;
      height: 100%;
      border: none;
   }
`