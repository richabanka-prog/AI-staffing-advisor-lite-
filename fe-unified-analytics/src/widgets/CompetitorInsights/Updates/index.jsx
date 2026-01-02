import { useMemo } from 'react'

import {
  AiBadge,
  Badge,
  Header,
  DownloadContainer,
  Body,
  UpdateContent,
  UpdateItem,
  UpdatesContainer,
  UpdateTitle,
  TitleContainer
} from './styles'

import Title from '../../../components/common/Title'
import Icon from '../../../components/common/Icon'
import WidgetEmptyState from '../../../components/common/WidgetEmptyState'
import WidgetDownload from '../../../components/common/WidgetDownload'

import { parseUpdates } from './helpers'

const Updates = ({
  data,
  config,
  onDownload,
}) => {
  const updates = useMemo(() => {
    const results = parseUpdates(data, config)
    return results
  }, [data, config])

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
            </>
          )
        }
        <DownloadContainer>
          <AiBadge>
            <Icon name="ai-large" />Powered by AI
          </AiBadge>
          {
            (!!onDownload) && (
              <WidgetDownload onDownload={onDownload} />
            )
          }
        </DownloadContainer>
      </Header>
      <Body>
        {
          (!!data?.length && !!updates?.length) && (
            updates.map((update) => (
              <UpdateItem key={JSON.stringify(update)}>
                <Icon name="ai-small" />
                <UpdateContent>
                  <UpdateTitle>{update.title}</UpdateTitle>
                  {update.type.getDescription(update.data, config, update.index)}
                </UpdateContent>
              </UpdateItem>
            ))
          )
        }
        {
          (!data?.length || !updates?.length) && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </UpdatesContainer>
  )
}

export default Updates
