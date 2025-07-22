import styled from "styled-components";
import { SearchBoxContainer } from "../../../../../../components/common/SearchBox/styles";
import { ThContainer } from "../../../../../../components/common/Th/styles";

export const BreakdownByContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  height: 100%;
  overflow: auto;
  flex: 1;

  ${SearchBoxContainer} {
    flex: 1;
    width: 100%;
  }
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const TableContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e8eaee;
  border-top: none;
  flex: 1;
  height: 100%;
  /* overflow: auto; */
  border-top: none;

  ${ThContainer} {
    white-space: nowrap;
  }
`;
export const RightAlign = styled.div`
  text-align: right;
  flex: 1;
`;
export const PaginationContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0 0.6rem;
  justify-self: flex-end;
  margin-top: 1rem;
`

export const Tag = styled.div`
  display: inline-block;
  margin-top: 6px;
  padding: 2px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  align-self: flex-start;
  background: ${({ color }) => {
    if (color === 'low') return '#ECFDF3';
    if (color === 'medium') return '#FFFAEB';
    if (color === 'high') return '#FEF3F2';
    if (color === 'very_high') return '#FEF3F2';
  }
  };
  color: ${({ color }) => {
    if (color === 'low') return '#027A48';
    if (color === 'medium') return '#B54708';
    if (color === 'high') return '#B42318';
    if (color === 'very_high') return '#B42318';
  }
  };
`;

export const JobTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;
export const JobTitleText = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: #101828;
`;
export const JobTitleSubText = styled.div`
  font-size: 14px;
  color: #475467;
  font-weight: 400;
`;
export const FillProbability = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;
export const TextContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;
export const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: #EFF3F8;
  border-radius: 12px;
  overflow: hidden;
`;

export const Progress = styled.div`
  height: 100%;
  width: ${props => props.width}%;
  background-color: ${props => props.color};
  border-radius: 12px;
`;