import { useState, useEffect, useContext } from 'react';
import styled from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Eye, Edit, Calendar, User, Clock, Image as ImageIcon } from 'lucide-react';
import { PostService } from '../services/postService';
import { AuthContext } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Toast } from '../components/Toast';

const FormContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 40px 20px;
  display: flex;
  flex-direction: column;
  gap: 32px;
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

const BackButton = styled(Button)`
  background: transparent;
  padding: 8px 16px;
  border-color: rgba(255, 255, 255, 0.05);

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    box-shadow: none;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 800;
  background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const SplitLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  width: 100%;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const FormPanel = styled.form`
  ${({ theme }) => theme.glass}
  padding: 32px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const TextAreaWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 500;
`;

const TextArea = styled.textarea`
  ${({ theme }) => theme.glass}
  color: ${({ theme }) => theme.colors.text};
  padding: 14px 16px;
  border-radius: 8px;
  font-size: 1rem;
  min-height: 250px;
  resize: vertical;
  outline: none;
  transition: ${({ theme }) => theme.transitions.default};

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 10px rgba(0, 240, 255, 0.2);
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.3);
  }
`;

const ImagePresetsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-top: 8px;
`;

const ImagePresetThumb = styled.div<{ $selected: boolean; $bg: string }>`
  height: 60px;
  border-radius: 8px;
  background-image: url(${({ $bg }) => $bg});
  background-size: cover;
  background-position: center;
  cursor: pointer;
  border: 2px solid ${({ theme, $selected }) => $selected ? theme.colors.primary : 'transparent'};
  box-shadow: ${({ theme, $selected }) => $selected ? theme.shadows.neonPrimary : 'none'};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    transform: scale(1.05);
  }
`;

// Preview Styles (matching PostDetail/Card styling exactly)
const PreviewPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;

  @media (max-width: 1024px) {
    display: none; // Hidden by default on tablet/mobile when not in preview tab
  }
`;

const MobileTabs = styled.div`
  display: none;
  gap: 12px;
  margin-bottom: 8px;

  @media (max-width: 1024px) {
    display: flex;
  }
`;

const TabButton = styled.button<{ $active: boolean }>`
  flex: 1;
  padding: 12px;
  border-radius: 8px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid ${({ theme, $active }) => $active ? theme.colors.primary : 'rgba(255,255,255,0.05)'};
  background: ${({ $active }) => $active ? 'rgba(0, 240, 255, 0.1)' : 'transparent'};
  color: ${({ theme, $active }) => $active ? theme.colors.primary : theme.colors.textMuted};
  transition: all ${({ theme }) => theme.transitions.fast};
`;

const PreviewFrame = styled.div`
  ${({ theme }) => theme.glass}
  padding: 32px;
  border-radius: 16px;
  max-height: calc(100vh - 200px);
  overflow-y: auto;
`;

const PreviewTitle = styled.h2`
  font-size: 2.25rem;
  font-weight: 800;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.text};
`;

const PreviewMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  padding-bottom: 16px;
  margin-top: 16px;
`;

const PreviewImage = styled.img`
  width: 100%;
  height: 250px;
  object-fit: cover;
  border-radius: 12px;
  margin-top: 24px;
`;

const PreviewBody = styled.div`
  font-size: 1.05rem;
  line-height: 1.7;
  color: #cbd5e1;
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  h3 {
    font-size: 1.3rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.primary};
    margin-top: 16px;
  }
`;

const PRESET_IMAGES = [
  'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=80', // React
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80', // Coding
  'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80', // Design
  'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=80', // Cyber/Security
];

export const PostForm = () => {
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;
  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('Prof. teste');
  const [imageUrl, setImageUrl] = useState(PRESET_IMAGES[0]);
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  
  const [activeMobileTab, setActiveMobileTab] = useState<'edit' | 'preview'>('edit');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (isEditMode) {
      const loadPost = async () => {
        const post = await PostService.getPost(id);
        if (post) {
          setTitle(post.title);
          setAuthor(post.author);
          setImageUrl(post.imageUrl);
          setDescription(post.description);
          setContent(post.content);
        } else {
          setToast({ message: 'Artigo não encontrado para edição.', type: 'error' });
        }
      };
      loadPost();
    }
  }, [id, isEditMode, isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim() || !description.trim() || !content.trim()) {
      setToast({ message: 'Por favor, preencha todos os campos.', type: 'error' });
      return;
    }

    setSaving(true);
    try {
      const postPayload = { title, author, imageUrl, description, content };
      if (isEditMode) {
        await PostService.updatePost(id, postPayload);
        setToast({ message: 'Artigo atualizado com sucesso!', type: 'success' });
      } else {
        await PostService.createPost(postPayload);
        setToast({ message: 'Artigo publicado com sucesso!', type: 'success' });
      }
      setTimeout(() => {
        navigate('/admin');
      }, 1500);
    } catch (err) {
      setToast({ message: 'Erro ao salvar artigo.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const getReadingTime = (text: string) => {
    const words = text.trim().split(/\s+/).length || 0;
    const time = Math.ceil(words / 200) || 1;
    return `${time} min de leitura`;
  };

  const parseMarkdown = (markdown: string) => {
    if (!markdown) return <p style={{ color: '#64748b' }}>Escreva o corpo do post para visualizá-lo em tempo real...</p>;
    return markdown.split('\n\n').map((block, idx) => {
      if (block.startsWith('### ') || block.startsWith('## ')) {
        return <h3 key={idx}>{block.replace('### ', '').replace('## ', '')}</h3>;
      }
      if (block.startsWith('- ')) {
        return (
          <ul key={idx} style={{ paddingLeft: '20px' }}>
            {block.split('\n').map((li, liIdx) => (
              <li key={liIdx}>{li.replace('- ', '')}</li>
            ))}
          </ul>
        );
      }
      return <p key={idx}>{block}</p>;
    });
  };

  if (!isAuthenticated) return null;

  return (
    <FormContainer>
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}

      <Header>
        <BackButton onClick={() => navigate('/admin')}>
          <ArrowLeft size={16} /> Voltar ao Painel
        </BackButton>
        <Title>{isEditMode ? 'Editar Artigo' : 'Nova Publicação'}</Title>
      </Header>

      <MobileTabs>
        <TabButton 
          $active={activeMobileTab === 'edit'} 
          onClick={() => setActiveMobileTab('edit')}
        >
          <Edit size={16} /> Editor
        </TabButton>
        <TabButton 
          $active={activeMobileTab === 'preview'} 
          onClick={() => setActiveMobileTab('preview')}
        >
          <Eye size={16} /> Visualizar
        </TabButton>
      </MobileTabs>

      <SplitLayout>
        <FormPanel 
          onSubmit={handleSubmit}
          style={{ display: activeMobileTab === 'preview' ? 'none' : 'flex' }}
        >
          <Input 
            label="Título do Artigo"
            type="text"
            placeholder="Ex: Dominando React Hooks em 5 Minutos"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            disabled={saving}
          />

          <Input 
            label="Nome do Autor"
            type="text"
            placeholder="Seu nome"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
            disabled={saving}
          />

          <TextAreaWrapper>
            <Label>Descrição Curta (Resumo do Feed)</Label>
            <TextArea 
              placeholder="Uma breve introdução ou resumo do artigo que aparecerá nos cards da página inicial..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              disabled={saving}
              style={{ minHeight: '80px' }}
            />
          </TextAreaWrapper>

          <TextAreaWrapper>
            <Label>Conteúdo do Artigo (Markdown simples)</Label>
            <TextArea 
              placeholder="Escreva aqui todo o conteúdo. Use '### Subtítulo' para seções e '- Item' para listas..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              disabled={saving}
            />
          </TextAreaWrapper>

          <div>
            <Label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ImageIcon size={16} /> Imagem de Capa
            </Label>
            <Input 
              type="text"
              placeholder="URL personalizada da imagem..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              disabled={saving}
              style={{ marginTop: '8px' }}
            />
            <ImagePresetsGrid>
              {PRESET_IMAGES.map((preset, idx) => (
                <ImagePresetThumb 
                  key={idx}
                  $bg={preset}
                  $selected={imageUrl === preset}
                  onClick={() => setImageUrl(preset)}
                />
              ))}
            </ImagePresetsGrid>
          </div>

          <Button type="submit" disabled={saving}>
            <Save size={18} /> {saving ? 'Salvando...' : 'Salvar e Publicar'}
          </Button>
        </FormPanel>

        <PreviewPanel 
          style={{ display: activeMobileTab === 'edit' ? 'none' : 'flex' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Visualização em Tempo Real</h2>
            <p style={{ fontSize: '0.85rem', color: '#a0a0b0' }}>Veja exatamente como os leitores visualizarão a sua publicação.</p>
          </div>
          <PreviewFrame>
            <PreviewTitle>{title || 'Título da Publicação'}</PreviewTitle>
            <PreviewMeta>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <User size={14} />
                <span>{author || 'Autor'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Calendar size={14} />
                <span>Hoje</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={14} />
                <span>{getReadingTime(content)}</span>
              </div>
            </PreviewMeta>
            {imageUrl && <PreviewImage src={imageUrl} alt={title} />}
            <PreviewBody>{parseMarkdown(content)}</PreviewBody>
          </PreviewFrame>
        </PreviewPanel>
      </SplitLayout>
      <style>{`
        /* Desktop styles overrides for tablet preview */
        @media (min-width: 1025px) {
          #edit-panel, #preview-panel {
            display: flex !important;
          }
          ${PreviewPanel} {
            display: flex !important;
          }
          ${FormPanel} {
            display: flex !important;
          }
        }
      `}</style>
    </FormContainer>
  );
};
