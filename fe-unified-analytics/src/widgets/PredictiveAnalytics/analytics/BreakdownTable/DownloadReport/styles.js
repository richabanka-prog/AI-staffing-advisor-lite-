import styled from "styled-components";
import { devices } from "../../../../../constants/AppConstants";
import { FilterLabelContainer, Text } from "../../../../../components/common/FilterLabel/styles";
import { Box } from "../../../../../components/common/Tooltip/styles"

export const DownloadReportContainer = styled.div`
  background-color: #FFFFFF;
  box-shadow: 0px 4px 6px 0px #0000000D;
  box-shadow: 0px 10px 15px 0px #0000001A;
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
  min-width: 40vw;
  max-width: 50vw;
  padding: 1.2rem;
  gap: 1rem;
  overflow-y: visible;
`

export const Header = styled.div`
  font-size: 1.1rem;
  font-weight: 600;
  color: #252F3F;
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`

export const FormSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const SectionTitle = styled.h3`
  overflow: hidden;
  color: #3D4759;
  text-overflow: ellipsis;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
`


export const RadioGroup = styled.div`
  display: flex;
  gap: 1.5rem;
`

export const RadioOption = styled.label`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  cursor: pointer;
  font-size: 0.9rem;
  color: #374151;
`

export const RadioInput = styled.input`
  width: 1rem;
  height: 1rem;
  accent-color: #283593;
  cursor: pointer;
`

export const RadioLabel = styled.span`
  font-weight: 400;
`

export const TextBox = styled.div`
  border: 1px solid #E2E8F0;
  border-radius: 0.3rem;
  color: #6A7185;
  font-size: 0.9rem;
  font-weight: 400;
  cursor: not-allowed;
  padding: 0.6rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const FiltersContainer = styled.div`
  border: 1px solid #E2E8F0;
  border-radius: 0.3rem;
  padding: 0.6rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  overflow: visible;
  max-width: 40vw;
  flex-wrap: wrap;
  cursor: default;

  ${FilterLabelContainer} {
    background: #E2E8F0;
    border-radius: 10rem;
    cursor: default;
  }

  ${Text} {
    text-transform: capitalize;
  }

  ${Box} {
    text-transform: capitalize;
  }
`

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;

  .DownloadSchedule__dropdown {
    z-index: auto;
  }
`

export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;

  @keyframes rotate {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  .loading-svg {

    img {
      animation: rotate 3s linear infinite;
    }
  }
`