import { useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { X, CheckCircle, AlertCircle } from 'lucide-react';

const slideIn = keyframes`
  from {
    transform: translateX(120%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
`;

const ToastContainer = styled.div<{ $type: 'success' | 'error' }>`
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 1000;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  border-radius: 12px;
  background: rgba(10, 10, 15, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid ${({ theme, $type }) => $type === 'success' ? theme.colors.success : theme.colors.error};
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37), 0 0 10px ${({ $type }) => $type === 'success' ? 'rgba(0, 255, 157, 0.2)' : 'rgba(255, 51, 102, 0.2)'};
  color: ${({ theme }) => theme.colors.text};
  animation: ${slideIn} 0.3s ease forwards;
`;

const IconWrapper = styled.div<{ $type: 'success' | 'error' }>`
  color: ${({ theme, $type }) => $type === 'success' ? theme.colors.success : theme.colors.error};
  display: flex;
  align-items: center;
`;

const Message = styled.span`
  font-size: 0.95rem;
  font-weight: 500;
`;

const CloseButton = styled.button`
  color: ${({ theme }) => theme.colors.textMuted};
  display: flex;
  align-items: center;
  transition: color ${({ theme }) => theme.transitions.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
  duration?: number;
}

export const Toast = ({ message, type, onClose, duration = 3000 }: ToastProps) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <ToastContainer $type={type}>
      <IconWrapper $type={type}>
        {type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
      </IconWrapper>
      <Message>{message}</Message>
      <CloseButton onClick={onClose}>
        <X size={16} />
      </CloseButton>
    </ToastContainer>
  );
};
