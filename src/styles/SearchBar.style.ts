import styled from "@emotion/styled";

export const SearchWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 20px auto;
  position: relative;
  width: 450px;
`;

export const SearchInput = styled.input`
  padding: 12px;
  width: 100%;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 14px;
  text-align: center;

  &:focus {
    border-color: #0070f3;
    outline: none;
  }
`;

export const SuggestionBox = styled.ul`
  position: absolute;
  top: 40px;
  width: 100%;
  background: #fff;
  border: 1px solid #ccc;
  border-radius: 4px;
  list-style: none;
  padding: 0;
  margin: 0;
  z-index: 10;
`;

export const SuggestionItem = styled.li`
  padding: 8px 12px;
  cursor: pointer;

  &:hover {
    background: #f5f5f5;
  }
`;



export const ClearIcon = styled.span`
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 18px;
  cursor: pointer;
  color: #888;
  transition: color 0.2s ease;

  &:hover {
    color: #333;
  }
`;

