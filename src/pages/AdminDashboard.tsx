import { useState, useEffect, useContext } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, BookOpen, MessageSquare, Clock, Loader2 } from 'lucide-react';
import { type Post, PostService } from '../services/postService';
import { AuthContext } from '../context/AuthContext';
import { Button } from '../components/Button';
import { ConfirmModal } from '../components/ConfirmModal';
import { Toast } from '../components/Toast';

const DashboardContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  gap: 40px;
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 580px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
`;

const TitleSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Title = styled.h1`
  font-size: 2.25rem;
  font-weight: 800;
  background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
`;

const MetricCard = styled.div`
  ${({ theme }) => theme.glass}
  padding: 24px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  gap: 20px;
`;

const MetricIcon = styled.div<{ $color: 'primary' | 'secondary' | 'success' }>`
  padding: 16px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $color }) => 
    $color === 'primary' ? 'rgba(0, 240, 255, 0.1)' : 
    $color === 'secondary' ? 'rgba(189, 0, 255, 0.1)' : 'rgba(0, 255, 157, 0.1)'};
  color: ${({ theme, $color }) => 
    $color === 'primary' ? theme.colors.primary : 
    $color === 'secondary' ? theme.colors.secondary : theme.colors.success};
  border: 1px solid ${({ $color }) => 
    $color === 'primary' ? 'rgba(0, 240, 255, 0.2)' : 
    $color === 'secondary' ? 'rgba(189, 0, 255, 0.2)' : 'rgba(0, 255, 157, 0.2)'};
`;

const MetricData = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const MetricValue = styled.span`
  font-size: 1.75rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

const MetricLabel = styled.span`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 500;
`;

const TableContainer = styled.div`
  ${({ theme }) => theme.glass}
  border-radius: 16px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.glass};
  width: 100%;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;
`;

const Th = styled.th`
  padding: 18px 24px;
  font-weight: 600;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textMuted};
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
`;

const Td = styled.td`
  padding: 18px 24px;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.text};
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
`;

const Tr = styled.tr`
  transition: background-color ${({ theme }) => theme.transitions.fast};

  &:hover {
    background-color: rgba(255, 255, 255, 0.02);
  }

  &:last-child td {
    border-bottom: none;
  }
`;

const ActionGroup = styled.div`
  display: flex;
  gap: 12px;
`;

const ActionButton = styled.button<{ $color: 'edit' | 'delete' }>`
  color: ${({ theme, $color }) => $color === 'edit' ? theme.colors.primary : theme.colors.error};
  background: ${({ $color }) => $color === 'edit' ? 'rgba(0, 240, 255, 0.08)' : 'rgba(255, 51, 102, 0.08)'};
  border: 1px solid ${({ $color }) => $color === 'edit' ? 'rgba(0, 240, 255, 0.15)' : 'rgba(255, 51, 102, 0.15)'};
  padding: 8px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme, $color }) => $color === 'edit' ? theme.colors.primary : theme.colors.error};
    color: ${({ theme }) => theme.colors.background};
    box-shadow: 0 0 10px ${({ $color }) => $color === 'edit' ? 'rgba(0, 240, 255, 0.3)' : 'rgba(255, 51, 102, 0.3)'};
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 0;
  gap: 16px;
  color: ${({ theme }) => theme.colors.primary};
`;

const PostTitleLink = styled.span`
  font-weight: 600;
  cursor: pointer;
  transition: color ${({ theme }) => theme.transitions.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const AdminDashboard = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; postId: string } | null>(null);
  const [totalCommentsCount, setTotalCommentsCount] = useState(0);

  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const fetchDashboardData = async () => {
    try {
      const allPosts = await PostService.getPosts();
      setPosts(allPosts);

      // Load all comments from localStorage to get the total comments count
      const localComments = localStorage.getItem('comments');
      if (localComments) {
        setTotalCommentsCount(JSON.parse(localComments).length);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setToast({ message: 'Erro ao carregar dados do painel.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchDashboardData();
  }, [isAuthenticated, navigate]);

  // Calculate dynamic metrics
  const getAverageReadingTime = () => {
    if (posts.length === 0) return 0;
    const totalWords = posts.reduce((acc, p) => acc + p.content.trim().split(/\s+/).length, 0);
    const totalMinutes = Math.ceil(totalWords / 200);
    return Math.ceil(totalMinutes / posts.length);
  };

  const handleDeleteClick = (postId: string) => {
    setDeleteModal({ isOpen: true, postId });
  };

  const handleConfirmDelete = async () => {
    if (!deleteModal) return;
    try {
      await PostService.deletePost(deleteModal.postId);
      setPosts(prev => prev.filter(p => p.id !== deleteModal.postId));
      setToast({ message: 'Artigo excluído com sucesso!', type: 'success' });
      
      // Update comments count dynamically after delete
      const localComments = localStorage.getItem('comments');
      if (localComments) {
        const comments = JSON.parse(localComments).filter((c: any) => c.postId !== deleteModal.postId);
        localStorage.setItem('comments', JSON.stringify(comments));
        setTotalCommentsCount(comments.length);
      }
    } catch (error) {
      setToast({ message: 'Falha ao excluir o artigo.', type: 'error' });
    } finally {
      setDeleteModal(null);
    }
  };

  if (!isAuthenticated) return null;

  return (
    <DashboardContainer>
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}

      <ConfirmModal
        isOpen={deleteModal?.isOpen || false}
        title="Excluir Artigo?"
        message="Esta ação é permanente e removerá o artigo bem como todos os comentários associados a ele."
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteModal(null)}
        confirmText="Excluir"
      />

      <Header>
        <TitleSection>
          <Title>Painel do Docente</Title>
          <Subtitle>Gerencie os artigos publicados, analise métricas simples e edite conteúdos.</Subtitle>
        </TitleSection>
        <Button onClick={() => navigate('/admin/post/new')}>
          <Plus size={18} /> Novo Artigo
        </Button>
      </Header>

      <MetricsGrid>
        <MetricCard>
          <MetricIcon $color="primary">
            <BookOpen size={24} />
          </MetricIcon>
          <MetricData>
            <MetricValue>{posts.length}</MetricValue>
            <MetricLabel>Artigos Publicados</MetricLabel>
          </MetricData>
        </MetricCard>

        <MetricCard>
          <MetricIcon $color="secondary">
            <MessageSquare size={24} />
          </MetricIcon>
          <MetricData>
            <MetricValue>{totalCommentsCount}</MetricValue>
            <MetricLabel>Comentários Recebidos</MetricLabel>
          </MetricData>
        </MetricCard>

        <MetricCard>
          <MetricIcon $color="success">
            <Clock size={24} />
          </MetricIcon>
          <MetricData>
            <MetricValue>{getAverageReadingTime()} min</MetricValue>
            <MetricLabel>Média de Leitura</MetricLabel>
          </MetricData>
        </MetricCard>
      </MetricsGrid>

      {loading ? (
        <LoadingContainer>
          <Loader2 size={44} style={{ animation: 'spin 1s linear infinite' }} />
          <span>Carregando painel de controle...</span>
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </LoadingContainer>
      ) : (
        <TableContainer>
          <Table>
            <thead>
              <tr>
                <Th>Título do Post</Th>
                <Th>Autor</Th>
                <Th>Data</Th>
                <Th style={{ textAlign: 'right' }}>Ações</Th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <Tr key={post.id}>
                  <Td>
                    <PostTitleLink onClick={() => navigate(`/post/${post.id}`)}>
                      {post.title}
                    </PostTitleLink>
                  </Td>
                  <Td>{post.author}</Td>
                  <Td>
                    {new Date(post.createdAt).toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric'
                    })}
                  </Td>
                  <Td style={{ textAlign: 'right' }}>
                    <ActionGroup style={{ justifyContent: 'flex-end' }}>
                      <ActionButton 
                        $color="edit" 
                        onClick={() => navigate(`/admin/post/edit/${post.id}`)}
                        title="Editar post"
                      >
                        <Edit2 size={16} />
                      </ActionButton>
                      <ActionButton 
                        $color="delete" 
                        onClick={() => handleDeleteClick(post.id)}
                        title="Deletar post"
                      >
                        <Trash2 size={16} />
                      </ActionButton>
                    </ActionGroup>
                  </Td>
                </Tr>
              ))}
              {posts.length === 0 && (
                <tr>
                  <Td colSpan={4} style={{ textAlign: 'center', color: '#a0a0b0', padding: '40px' }}>
                    Nenhum artigo publicado ainda. Clique em "Novo Artigo" para começar!
                  </Td>
                </tr>
              )}
            </tbody>
          </Table>
        </TableContainer>
      )}
    </DashboardContainer>
  );
};
