import styled from "@emotion/styled";

export const PaginationWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin: 24px 0;
  gap: 8px;
`;

export const PageButton = styled.button<{ active?: boolean }>`
  padding: 8px 12px;
  border: none;
  border-radius: 4px;
  background: ${({ active }) => (active ? "#0070f3" : "#ffffff")};
  color: ${({ active }) => (active ? "#ffffff" : "#333333")};
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #ff4081;
    color: #ffffff;
  }
`;
