import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import { setSearch } from "../store/reducers/productSlice";
import {
  SearchInput,
  SearchWrapper,
  SuggestionBox,
  SuggestionItem,
  ClearIcon,
} from "../styles/SearchBar.style";

const SearchBar: React.FC = () => {
  const dispatch = useDispatch();
  const search = useSelector((state: RootState) => state.products.search);
  const products = useSelector((state: RootState) => state.products.items);

  const [inputValue, setInputValue] = useState(search); // local input state
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    const handler = setTimeout(() => {
      dispatch(setSearch(inputValue));
    }, 300); 

    return () => {
      clearTimeout(handler);
    };
  }, [inputValue, dispatch]);

  const suggestions = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (value: string) => {
    setInputValue(value);
    dispatch(setSearch(value));
    setShowSuggestions(false);
  };

  const handleClear = () => {
    setInputValue("");
    dispatch(setSearch(""));
    setShowSuggestions(false);
  };

  return (
    <SearchWrapper>
      <div style={{ position: "relative", width: "100%" }}>
        <SearchInput
          type="text"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setShowSuggestions(true);
          }}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          placeholder="Search products..."
        />

        {inputValue && <ClearIcon onClick={handleClear}>&times;</ClearIcon>}
      </div>

      {showSuggestions && search && suggestions.length > 0 && (
        <SuggestionBox>
          {suggestions.slice(0, 5).map((s) => (
            <SuggestionItem key={s.id} onClick={() => handleSelect(s.title)}>
              {s.title}
            </SuggestionItem>
          ))}
        </SuggestionBox>
      )}
    </SearchWrapper>
  );
};

export default SearchBar;
