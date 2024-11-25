import React from 'react'

import {
  AiBadge,
  Badge,
  Bullet,
  Header,
  ContentContainer,
  UpdateContent,
  UpdateDescription,
  UpdateItem,
  UpdatesContainer,
  UpdateTitle,
  TitleContainer
} from './styles'

import Title from '../../../components/common/Title'
import Icon from '../../../components/common/Icon'
import WidgetEmptyState from '../../../components/common/WidgetEmptyState'

const updates = [
  {
    title: 'New benefits added',
    description: 'Uber has added 5 new benefits in the last month, including gym memberships and tuition reimbursement.'
  },
  {
    title: 'Salary increase',
    description: 'Amazon has increased salary for 23% of the jobs.'
  },
  {
    title: 'Benefits variation by location',
    description: 'Uber offers different benefits for the same job in different locations, with enhanced health benefits in Location C.'
  },
  {
    title: 'Salary variation by location',
    description: 'Uber has added 5 new benefits in the last month, including gym memberships and tuition reimbursement.'
  }
]

const Updates = ({
  data,
  config
}) => {
  return (
    <UpdatesContainer>
      <Header>
        {
          !!config?.showTitle && (
            <>
              <TitleContainer>
                <Title text={config?.title || ""} />
                <Badge>05</Badge>
              </TitleContainer>
              <AiBadge>
                <Icon name="ai-large" />Powered by AI
              </AiBadge>
            </>
          )
        }
      </Header>
      {
        // !!data?.length && (
        <ContentContainer>
          {
            updates.map((update) => (
              <UpdateItem key={update.title}>
                <Icon name="ai-small" />
                <UpdateContent>
                  <UpdateTitle>{update.title}</UpdateTitle>
                  {
                    update.description && (
                      <UpdateDescription>{update.description}</UpdateDescription>
                    )
                  }
                </UpdateContent>
              </UpdateItem>
            ))
          }
        </ContentContainer>
        // )
      }
      {/* {
        (!data?.length) && (
          <WidgetEmptyState />
        )
      } */}
    </UpdatesContainer>
  )
}

export default Updates
