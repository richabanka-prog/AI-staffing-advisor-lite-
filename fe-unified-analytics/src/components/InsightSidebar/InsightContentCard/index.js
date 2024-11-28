import React from 'react'
import { InsightContentAnswer, InsightContentCardContainer } from './styles';
import { InsightContentTitle } from '../styles';
import Icon from '../../common/Icon';

const InsightContentCard = ({question, answer}) => {
  return (
    <InsightContentCardContainer>
      <InsightContentTitle>
         {question}
         <Icon icon="chevron-down" className="chevron-down" alt="chevron-down" />
      </InsightContentTitle>
      <InsightContentAnswer>{answer}</InsightContentAnswer>
    </InsightContentCardContainer>
  );
};

export default InsightContentCard;