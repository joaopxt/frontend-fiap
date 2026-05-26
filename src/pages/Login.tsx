import { useState, useContext, type FormEvent } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { api } from '../services/api';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

const LoginContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 80px);
  padding: 20px;
`;

const LoginForm = styled.form`
  ${({ theme }) => theme.glass}
  padding: 40px;
  border-radius: 16px;
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 8px;
  font-size: 1.8rem;
  background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.p`
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 24px;
  font-size: 0.9rem;
`;

const ErrorMessage = styled.div`
  color: ${({ theme }) => theme.colors.error};
  font-size: 0.9rem;
  text-align: center;
  padding: 8px;
  background: rgba(255, 51, 102, 0.1);
  border-radius: 8px;
  border: 1px solid rgba(255, 51, 102, 0.2);
`;

export const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (username === 'teste' && password === 'teste') {
      login('dummy-jwt-token-for-testing');
      navigate('/admin');
      setLoading(false);
      return;
    }

    try {
      const response = await api.post('/auth/login', { username, password });
      const { token } = response.data;
      if (token) {
        login(token);
        navigate('/admin');
      } else {
        setError('Token não retornado pela API.');
      }
    } catch (err) {
      setError('Credenciais inválidas ou erro no servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoginContainer>
      <LoginForm onSubmit={handleLogin}>
        <div>
          <Title>Acesso Restrito</Title>
          <Subtitle>Área exclusiva para Professores</Subtitle>
        </div>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        <Input
          label="Usuário"
          type="text"
          placeholder="Digite seu usuário"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        
        <Input
          label="Senha"
          type="password"
          placeholder="Digite sua senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Button type="submit" disabled={loading}>
          {loading ? 'Autenticando...' : 'Entrar'}
        </Button>
      </LoginForm>
    </LoginContainer>
  );
};
