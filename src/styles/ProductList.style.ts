import styled from "@emotion/styled";

export const ListWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
  justify-items: center; /* center each card in its grid cell */
  width: 100%;
`;
