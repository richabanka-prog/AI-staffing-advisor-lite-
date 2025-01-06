import React, { useMemo } from 'react'

import {
  AiBadge,
  Badge,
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

import { parseUpdates } from './helpers'


const Updates = ({
  data,
  config,
  filters,
  uiConfig
}) => {
  const updates = useMemo(() => {
    const results = parseUpdates(data, config, filters)
    return results
  }, [data, config, filters])

  return (
    <UpdatesContainer>
      <Header>
        {
          !!config?.showTitle && (
            <>
              <TitleContainer>
                <Title text={config?.title || ""} />
                {
                  !!updates?.length && (
                    <Badge>{updates?.length || ""}</Badge>
                  )
                }
              </TitleContainer>
              <AiBadge>
                <Icon name="ai-large" />Powered by AI
              </AiBadge>
            </>
          )
        }
      </Header>
      {
        !!data?.length && (
          <ContentContainer>
            {
              updates.map((update) => (
                <UpdateItem key={JSON.stringify(update)}>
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
        )
      }
      {
        (!data?.length) && (
          <WidgetEmptyState />
        )
      }
    </UpdatesContainer>
  )
}

export default Updates
