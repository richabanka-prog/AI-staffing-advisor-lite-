import React from 'react'
import {
  CompetitorBenefitsContainer,
  Header,
  ContentContainer,
  Description,
  BenefitsGrid,
  BenefitItem,
  BenefitText,
  LegendsContainer,
  Legend,
  Count,
} from './styles'

import Icon from '../../../components/common/Icon'
import Title from '../../../components/common/Title'
import WidgetEmptyState from '../../../components/common/WidgetEmptyState'

const benefits = [
  { icon: 'trend-up-blue', name: 'Health Insurance', count: 5, color: '#EFF3F8' },
  { icon: 'trend-up-blue', name: 'Life Insurance', count: 5, color: '#EFF3F8' },
  { icon: 'trend-up-blue', name: 'Free Meal', count: 5, color: '#EFF3F8' },
  { icon: 'trend-up-blue', name: 'Maternity leave', count: 5, color: '#EFF3F8' },
  { icon: 'trend-up-blue', name: 'Paid time off', count: 4, color: '#FFF3E0' },
  { icon: '', name: 'Overtime compensation', count: 3, color: '#EFF3F8' },
  { icon: 'star-blue', name: 'Retirement Plan', count: 3, color: '#EFF3F8' },
  { icon: 'star-blue', name: 'Disability Insurance', count: 2, color: '#EFF3F8' },
  { icon: 'trend-up-blue', name: 'Child care assistance', count: 3, color: '#FFF3E0' },
]

const filters = [
  { icon: '', label: 'Exclusive', color: '#EFF3F8' },
  { icon: 'trend-up-blue', label: 'Trending', color: '#f97316' },
  { icon: 'star-blue', label: 'Recently added', color: '#8b5cf6' },
]

const description = "You meet 80% of the industry benchmark for benefits. 3 trending benefits are missing from your offerings."

const CompetitorBenefits = ({
  data,
  config
}) => {
  return (
    <CompetitorBenefitsContainer>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
      </Header>
      {
        // !!data?.length && (
        <ContentContainer>
          <Description>
            {description}
          </Description>
          <BenefitsGrid>
            {
              benefits.map((benefit, index) => (
                <BenefitItem key={index} color={benefit.color}>
                  <Icon name={benefit.icon} />
                  <BenefitText>
                    {benefit.name}
                    <Count>({benefit.count})</Count>
                  </BenefitText>
                </BenefitItem>
              ))
            }
          </BenefitsGrid>
          <LegendsContainer>
            {
              filters.map((filter, index) => (
                <Legend key={index}>
                  <Icon name={filter.icon} alt="cpa" />
                  {filter.label}
                </Legend>
              ))
            }
          </LegendsContainer>
        </ContentContainer>
        // )
      }
      {/* {
        (!data?.length) && (
          <WidgetEmptyState />
        )
      } */}
    </CompetitorBenefitsContainer>
  )
}

export default CompetitorBenefits
