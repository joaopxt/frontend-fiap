import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Send, Calendar } from 'lucide-react';
import { type BlogComment, PostService } from '../services/postService';
import { Button } from './Button';
import { Input } from './Input';

const SectionContainer = styled.section`
  display: flex;
  flex-direction: column;
  gap: 32px;
  width: 100%;
  margin-top: 48px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  padding-top: 48px;
`;

const SectionTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

const CommentForm = styled.form`
  ${({ theme }) => theme.glass}
  padding: 24px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FormTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

const TextArea = styled.textarea`
  ${({ theme }) => theme.glass}
  color: ${({ theme }) => theme.colors.text};
  padding: 14px 16px;
  border-radius: 8px;
  font-size: 1rem;
  min-height: 100px;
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

const CommentsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const CommentCard = styled.div`
  ${({ theme }) => theme.glass}
  padding: 20px;
  border-radius: 12px;
  display: flex;
  gap: 16px;
`;

const Avatar = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.background};
  font-size: 1.1rem;
  flex-shrink: 0;
`;

const CommentContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex-grow: 1;
`;

const CommentHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
`;

const CommentAuthor = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  font-size: 1rem;
`;

const CommentDate = styled.span`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textMuted};
  display: flex;
  align-items: center;
  gap: 4px;
`;

const CommentText = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.5;
`;

interface CommentSectionProps {
  postId: string;
}

export const CommentSection: React.FC<CommentSectionProps> = ({ postId }) => {
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchComments = async () => {
      const data = await PostService.getComments(postId);
      setComments(data.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()));
    };

    fetchComments();
  }, [postId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !content.trim()) return;

    setSubmitting(true);
    try {
      const newComment = await PostService.addComment(postId, author.trim(), content.trim());
      setComments(prev => [...prev, newComment]);
      setContent('');
    } catch (error) {
      console.error('Error adding comment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const getInitials = (name: string) => {
    return name.trim().split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
  };

  return (
    <SectionContainer>
      <SectionTitle>Discussão ({comments.length})</SectionTitle>

      <CommentForm onSubmit={handleSubmit}>
        <FormTitle>Deixe seu comentário</FormTitle>
        <Input 
          type="text"
          placeholder="Seu nome"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
          disabled={submitting}
        />
        <TextArea 
          placeholder="O que achou deste artigo? Deixe seu feedback..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          disabled={submitting}
        />
        <Button type="submit" disabled={submitting} style={{ alignSelf: 'flex-start' }}>
          <Send size={16} /> {submitting ? 'Enviando...' : 'Comentar'}
        </Button>
      </CommentForm>

      <CommentsList>
        {comments.map((comment) => (
          <CommentCard key={comment.id}>
            <Avatar>{getInitials(comment.author) || 'U'}</Avatar>
            <CommentContentWrapper>
              <CommentHeader>
                <CommentAuthor>{comment.author}</CommentAuthor>
                <CommentDate>
                  <Calendar size={12} />
                  {new Date(comment.createdAt).toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </CommentDate>
              </CommentHeader>
              <CommentText>{comment.content}</CommentText>
            </CommentContentWrapper>
          </CommentCard>
        ))}
      </CommentsList>
    </SectionContainer>
  );
};
