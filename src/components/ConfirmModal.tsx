import styled, { keyframes } from 'styled-components';
import { AlertTriangle } from 'lucide-react';
import { Button } from './Button';

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const scaleUp = keyframes`
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 999;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  animation: ${fadeIn} 0.2s ease forwards;
`;

const ModalBox = styled.div`
  ${({ theme }) => theme.glass}
  padding: 32px;
  border-radius: 16px;
  width: 100%;
  max-width: 440px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  text-align: center;
  box-shadow: ${({ theme }) => theme.shadows.glass};
  animation: ${scaleUp} 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
`;

const WarningIconWrapper = styled.div`
  color: ${({ theme }) => theme.colors.error};
  background: rgba(255, 51, 102, 0.1);
  padding: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 51, 102, 0.2);
`;

const Title = styled.h3`
  font-size: 1.35rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

const Message = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.5;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 16px;
  width: 100%;
  margin-top: 8px;
`;

const ModalButton = styled(Button)`
  flex: 1;
  justify-content: center;
`;

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
}

export const ConfirmModal = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar'
}: ConfirmModalProps) => {
  if (!isOpen) return null;

  return (
    <ModalOverlay onClick={onCancel}>
      <ModalBox onClick={(e) => e.stopPropagation()}>
        <WarningIconWrapper>
          <AlertTriangle size={32} />
        </WarningIconWrapper>
        <div>
          <Title>{title}</Title>
          <Message style={{ marginTop: '8px' }}>{message}</Message>
        </div>
        <ButtonGroup>
          <ModalButton 
            onClick={onCancel} 
            style={{ background: 'transparent', borderColor: 'rgba(255, 255, 255, 0.1)' }}
          >
            {cancelText}
          </ModalButton>
          <ModalButton 
            onClick={onConfirm} 
            style={{ 
              background: 'rgba(255, 51, 102, 0.1)', 
              borderColor: '#ff3366', 
              color: '#ff3366',
              boxShadow: '0 0 10px rgba(255, 51, 102, 0.2)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#ff3366';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.boxShadow = '0 0 15px rgba(255, 51, 102, 0.6)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'rgba(255, 51, 102, 0.1)';
              e.currentTarget.style.color = '#ff3366';
              e.currentTarget.style.boxShadow = '0 0 10px rgba(255, 51, 102, 0.2)';
            }}
          >
            {confirmText}
          </ModalButton>
        </ButtonGroup>
      </ModalBox>
    </ModalOverlay>
  );
};
