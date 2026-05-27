import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Search, Loader2 } from 'lucide-react';
import { type Post, PostService } from '../services/postService';
import { Card } from '../components/Card';
import { Input } from '../components/Input';

const HomeContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  gap: 48px;
`;

const HeroSection = styled.header`
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 40px 0;
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: 800;
  letter-spacing: -1px;
  background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  @media (max-width: 768px) {
    font-size: 2.25rem;
  }
`;

const HeroSub = styled.p`
  font-size: 1.15rem;
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const SearchWrapper = styled.div`
  max-width: 500px;
  width: 100%;
  margin: 0 auto;
  position: relative;
`;

const SearchIconWrapper = styled.div`
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-55%);
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Grid = styled.main`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 32px;
  width: 100%;
`;

const LoadingState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 0;
  gap: 16px;
  color: ${({ theme }) => theme.colors.primary};
`;

const NoResults = styled.div`
  text-align: center;
  padding: 60px 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 1.1rem;
`;

const LoadingText = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 1rem;
  font-weight: 500;
`;

export const Home: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Debounce the search term so we hit the backend's ?search= endpoint
  // only after the user stops typing.
  useEffect(() => {
    const timeout = setTimeout(() => {
      const fetchPosts = async () => {
        setLoading(true);
        setError(false);
        try {
          const data = await PostService.getPosts(searchTerm);
          setPosts(data);
        } catch (err) {
          console.error('Error fetching posts:', err);
          setError(true);
        } finally {
          setLoading(false);
        }
      };
      fetchPosts();
    }, searchTerm ? 350 : 0);

    return () => clearTimeout(timeout);
  }, [searchTerm]);

  const filteredPosts = posts;

  return (
    <HomeContainer>
      <HeroSection>
        <HeroTitle>FIAP TechBlog</HeroTitle>
        <HeroSub>
          Compartilhando conhecimento de ponta sobre tecnologia, desenvolvimento web e engenharia de software diretamente de nossos especialistas.
        </HeroSub>
      </HeroSection>

      <SearchWrapper>
        <Input 
          type="text"
          placeholder="Buscar por título, autor ou palavra-chave..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <SearchIconWrapper>
          <Search size={20} />
        </SearchIconWrapper>
      </SearchWrapper>

      {loading ? (
        <LoadingState>
          <Loader2 size={48} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
          <LoadingText>Carregando postagens do futuro...</LoadingText>
        </LoadingState>
      ) : error ? (
        <NoResults>
          Não foi possível carregar os posts. Verifique se o backend está em execução e tente novamente.
        </NoResults>
      ) : filteredPosts.length > 0 ? (
        <Grid>
          {filteredPosts.map(post => (
            <Card key={post.id} post={post} />
          ))}
        </Grid>
      ) : (
        <NoResults>
          Nenhum artigo encontrado para "{searchTerm}". Tente outras palavras-chave.
        </NoResults>
      )}

      {/* Add spin animation locally in styles just in case */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </HomeContainer>
  );
};
