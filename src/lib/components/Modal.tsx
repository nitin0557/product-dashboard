// src/components/Modal.tsx
import React from "react";
import styled from "@emotion/styled";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 10px; /* prevents modal touching screen edges on mobile */

  .edit-title{
    max-width: 90%;
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;    
  }
`;

const Content = styled.div`
  background: #fff;
  border-radius: 12px;
  width: 100%;
  max-width: 600px;
  padding: 0;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  position: relative;

  @media (max-width: 480px) {
    max-width: 95%;
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #eee;
`;

const Title = styled.h2`
  font-size: 18px;
  font-weight: 600;
  margin: 0;
`;

const CloseButton = styled.button`
  border: none;
  background: transparent;
  font-size: 30px;
  cursor: pointer;
  color: #666;
  position: absolute;
  right: 18px;
  top: 32px;

  &:hover {
    color: #000;
  }
`;


const Body = styled.div`
  padding: 20px;
`;

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <Overlay>
      <Content>
        {/* <Header>
          <Title>Add Product</Title> 
         
        </Header> */}
        <Body>
           <CloseButton onClick={onClose}>×</CloseButton>
          {children}</Body>
      </Content>
    </Overlay>
  );
};
