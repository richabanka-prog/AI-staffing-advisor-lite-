import styled from "styled-components";

export const JobQualityContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  padding: 1rem 1.5rem;
  position: relative;
  height: 100%;
  flex: 1;
`;
export const Header = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.4rem 0rem 0rem 0.4rem;
  box-sizing: border-box;
`;
export const ScoreTitle = styled.h5`
  color: #6a7185;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05rem;
`;
export const Footer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  width: 100%;
  align-self: flex-end;
  align-items: flex-end;
`;
export const EmptyContainer = styled.div`
  min-height: 40vh;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    color: #9fa6b2;
  }
`;
export const ScoreBanner = styled.div`
  background-color: #f7f9fb;
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  border-radius: 0.6rem;
`;
export const IconContainer = styled.div`
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.2rem;
  background: #e7ebf7;
  border: 0.36px solid #f2f2f2;
  box-shadow: 0px 2.857142686843872px 21.428569793701172px 0px #0000000a;
`;
export const BannerText = styled.span`
  font-size: 0.8rem;
  font-weight: 500;
  color: #6a7185;
`;
export const ScoreComparisonBanner = styled.div`
  position: relative;
  background: #f9f9f9;
  border-radius: 0.6rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 1rem;
  padding-top: 3rem;

  .JobQuality__ScoreBanner-og {
    position: absolute;
    top: 1.25rem;
  }
  .JobQuality__ScoreBanner-opt {
    position: absolute;
    top: 0.7rem;
  }
`;
export const Labels = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const LabelText = styled.span`
  color: #929aaf;
  font-size: 0.8rem;
  font-weight: 400;
`;
