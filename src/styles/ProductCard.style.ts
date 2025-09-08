import styled from "@emotion/styled";

export const Card = styled.div`
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 300px;
  transition: transform 0.3s ease, box-shadow 0.3s ease; /* smooth animation */

  &:hover {
    transform: translateY(-5px) scale(1.03); /* lift + zoom */
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15); /* stronger shadow */
  }
`;


export const Image = styled.img`
  width: 100%;
  height: 200px;
  object-fit: contain;
  border-radius: 4px;
  transition: transform 0.3s ease; /* smooth animation */

  &:hover {
    transform: scale(1.05); /* zoom slightly */
  }
`;


export const Title = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #333;
  max-width: 100%;
  white-space: nowrap; /* single-line truncation */
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const Price = styled.span`
  font-size: 14px;
  color: #0070f3;
  font-weight: 500;
`;

export const Actions = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
`;

// Buttons remain the same
export const Button = styled.button`
  padding: 6px 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  background: #0070f3;
  color: white;
  transition: background 0.2s;

  &:hover {
    background: #0056b3;
  }
`;

// For multi-line description truncation (optional)
export const Description = styled.p`
  font-size: 14px;
  color: #666;
  display: -webkit-box;
  -webkit-line-clamp: 3; /* show max 3 lines */
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`;
