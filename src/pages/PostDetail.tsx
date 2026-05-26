import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, User, ArrowLeft, Clock, Loader2 } from 'lucide-react';
import { type Post, PostService } from '../services/postService';
import { CommentSection } from '../components/CommentSection';
import { Button } from '../components/Button';

const Container = styled.article`
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const BackButton = styled(Button)`
  align-self: flex-start;
  background: transparent;
  padding: 8px 16px;
  border-color: rgba(255, 255, 255, 0.05);

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    box-shadow: none;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Header = styled.header`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Title = styled.h1`
  font-size: 2.75rem;
  font-weight: 800;
  line-height: 1.25;
  color: ${({ theme }) => theme.colors.text};

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const MetaInfo = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textMuted};
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  padding-bottom: 24px;
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const CoverImage = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.05);

  @media (max-width: 768px) {
    height: 250px;
  }
`;

const ContentBody = styled.div`
  font-size: 1.15rem;
  line-height: 1.8;
  color: #e2e8f0;
  display: flex;
  flex-direction: column;
  gap: 24px;

  p {
    margin-bottom: 8px;
  }

  h3 {
    font-size: 1.5rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.primary};
    margin-top: 24px;
    margin-bottom: 8px;
  }

  ul {
    padding-left: 24px;
    margin-bottom: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  li {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  code {
    background: rgba(0, 240, 255, 0.08);
    color: ${({ theme }) => theme.colors.primary};
    padding: 2px 6px;
    border-radius: 4px;
    font-family: monospace;
    font-size: 0.95rem;
  }
`;

const LoadingState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 150px);
  gap: 16px;
  color: ${({ theme }) => theme.colors.primary};
`;

const NotFound = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 150px);
  gap: 24px;
  text-align: center;
`;

export const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPost = async () => {
      if (!id) return;
      try {
        const data = await PostService.getPost(id);
        setPost(data);
      } catch (error) {
        console.error('Error fetching post detail:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <LoadingState>
        <Loader2 size={48} style={{ animation: 'spin 1s linear infinite' }} />
        <span>Carregando artigo...</span>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </LoadingState>
    );
  }

  if (!post) {
    return (
      <NotFound>
        <h2>Artigo não encontrado</h2>
        <p style={{ color: '#a0a0b0' }}>O link que você acessou pode ter expirado ou o artigo foi removido.</p>
        <Button onClick={() => navigate('/')}>
          <ArrowLeft size={18} /> Voltar ao Feed
        </Button>
      </NotFound>
    );
  }

  // Basic parser for mock markdown format (headers, paragraphs, lists)
  const renderContent = (content: string) => {
    return content.split('\n\n').map((block, idx) => {
      if (block.startsWith('### ')) {
        return <h3 key={idx}>{block.replace('### ', '')}</h3>;
      }
      if (block.startsWith('## ')) {
        return <h3 key={idx}>{block.replace('## ', '')}</h3>;
      }
      if (block.startsWith('- ')) {
        return (
          <ul key={idx}>
            {block.split('\n').map((li, liIdx) => (
              <li key={liIdx}>
                {li.replace('- ', '').split('**').map((part, partIdx) => 
                  partIdx % 2 === 1 ? <strong key={partIdx}>{part}</strong> : part
                )}
              </li>
            ))}
          </ul>
        );
      }
      
      // Inline markdown codes and bolding
      const parsedText = block.split('`').map((segment, segIdx) => {
        if (segIdx % 2 === 1) {
          return <code key={segIdx}>{segment}</code>;
        }
        return segment.split('**').map((part, partIdx) => 
          partIdx % 2 === 1 ? <strong key={partIdx}>{part}</strong> : part
        );
      });

      return <p key={idx}>{parsedText}</p>;
    });
  };

  const formattedDate = new Date(post.createdAt).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  // Simple reading time estimator (average 200 words per minute)
  const getReadingTime = (text: string) => {
    const words = text.trim().split(/\s+/).length;
    const time = Math.ceil(words / 200);
    return `${time} min de leitura`;
  };

  return (
    <Container>
      <BackButton onClick={() => navigate('/')}>
        <ArrowLeft size={16} /> Voltar ao Feed
      </BackButton>

      <Header>
        <Title>{post.title}</Title>
        <MetaInfo>
          <MetaItem>
            <User size={16} />
            <span>{post.author}</span>
          </MetaItem>
          <MetaItem>
            <Calendar size={16} />
            <span>{formattedDate}</span>
          </MetaItem>
          <MetaItem>
            <Clock size={16} />
            <span>{getReadingTime(post.content)}</span>
          </MetaItem>
        </MetaInfo>
      </Header>

      <CoverImage src={post.imageUrl} alt={post.title} />

      <ContentBody>{renderContent(post.content)}</ContentBody>

      <CommentSection postId={post.id} />
    </Container>
  );
};
