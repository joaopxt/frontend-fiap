import React, { useContext } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, User, Terminal } from 'lucide-react';
import { Button } from './Button';

const NavContainer = styled.nav`
  ${({ theme }) => theme.glass}
  position: sticky;
  top: 0;
  z-index: 100;
  padding: 16px 32px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-left: none;
  border-right: none;
  border-top: none;
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  gap: 8px;
  
  span {
    background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const Navbar: React.FC = () => {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <NavContainer>
      <Logo to="/">
        <Terminal size={28} color="#00f0ff" />
        <span>TechBlog</span>
      </Logo>
      <NavActions>
        {isAuthenticated ? (
          <>
            <Button onClick={() => navigate('/admin')}>
              <User size={18} /> Painel Admin
            </Button>
            <Button onClick={handleLogout} style={{ background: 'transparent', borderColor: 'transparent' }}>
              <LogOut size={18} /> Sair
            </Button>
          </>
        ) : (
          <Button onClick={() => navigate('/login')}>
            <User size={18} /> Sou Professor
          </Button>
        )}
      </NavActions>
    </NavContainer>
  );
};
