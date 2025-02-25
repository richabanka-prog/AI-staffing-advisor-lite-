import {
  Result,
  SearchMSAContainer
} from "./styles";

import Icon from "../../../../components/common/Icon";

const SearchMSA = ({
  results,
  className,
  onSelect,
  selected
}) => {
  return (
    <SearchMSAContainer className={className}>
      {
        results?.map((result) => (
          <Result
            key={result.id}
            selected={result.id === selected}
            onClick={() => onSelect(result)}
          >
            {`${result.country} > ${result.value}`}
            {
              (result.id === selected) && (
                <Icon
                  name="tick"
                  style={{ cursor: "pointer" }}
                  width="14"
                  height="14"
                />
              )
            }
          </Result>
        ))
      }
    </SearchMSAContainer>
  );
}

export default SearchMSA;
