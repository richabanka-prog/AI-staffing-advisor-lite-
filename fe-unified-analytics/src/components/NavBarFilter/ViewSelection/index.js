import React from 'react';
import { useSearchParams } from 'react-router-dom';

import {
  ViewSelectionContainer,
  ViewsContainer,
  EmptyContainer,
} from "./styles"

import View from './View';
import EmptyText from '../../common/EmptyText';
import Loader from '../../common/Loader';

import { LOOKER_FILTER_KEYS } from '../../../constants/AppConstants';

const ViewSelection = ({
  views = [],
  hierarchyData,
  loadingStates,
  onOptionChange
}) => {
  let [searchParams] = useSearchParams();

  const checkViewUniqueness = (name) => {
    return views?.some(item => item.name === name)
  }

  return (
    <ViewSelectionContainer>
      <ViewsContainer>
        {
          (!loadingStates?.get && !!views?.length) && (
            views.map((view) => (
              <View
                key={JSON.stringify(view)}
                view={view}
                isSeleted={!!view?.filterId && (view?.filterId === Object.fromEntries([...searchParams])[LOOKER_FILTER_KEYS.FILTER_ID])}
                checkUniqueness={checkViewUniqueness}
                hierarchyData={hierarchyData}
                loadingStates={loadingStates}
                onOptionChange={onOptionChange}
              />
            ))
          )
        }
        {
          (!loadingStates?.get && !views?.length) && (
            <EmptyContainer>
              <EmptyText />
            </EmptyContainer>
          )
        }
        {
          !!loadingStates?.get && (
            <EmptyContainer>
              <Loader size="small" />
            </EmptyContainer>
          )
        }
      </ViewsContainer>
    </ViewSelectionContainer>
  );
}

export default ViewSelection;