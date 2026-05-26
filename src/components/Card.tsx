import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import type { Post } from '../services/mockData';

const CardContainer = styled.article`
  ${({ theme }) => theme.glass}
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  transition: ${({ theme }) => theme.transitions.default};
  cursor: pointer;

  &:hover {
    transform: translateY(-6px);
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: ${({ theme }) => theme.shadows.neonPrimary};
    
    img {
      transform: scale(1.05);
    }
  }
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 200px;
  overflow: hidden;
  position: relative;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
`;

const CardImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
`;

const CardContent = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  gap: 12px;
`;

const MetaInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const MetaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const CardTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.4;
  color: ${({ theme }) => theme.colors.text};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const CardDescription = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.6;
  flex-grow: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ReadMoreLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.primary};
  margin-top: 12px;
  transition: color ${({ theme }) => theme.transitions.fast};

  &:hover {
    color: ${({ theme }) => theme.colors.secondary};
  }
`;

interface CardProps {
  post: Post;
}

export const Card: React.FC<CardProps> = ({ post }) => {
  const formattedDate = new Date(post.createdAt).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  return (
    <CardContainer>
      <ImageWrapper>
        <CardImage src={post.imageUrl} alt={post.title} />
      </ImageWrapper>
      <CardContent>
        <MetaInfo>
          <MetaItem>
            <User size={14} />
            <span>{post.author}</span>
          </MetaItem>
          <MetaItem>
            <Calendar size={14} />
            <span>{formattedDate}</span>
          </MetaItem>
        </MetaInfo>
        <CardTitle>{post.title}</CardTitle>
        <CardDescription>{post.description}</CardDescription>
        <ReadMoreLink to={`/post/${post.id}`}>
          Ler Artigo <ArrowRight size={16} />
        </ReadMoreLink>
      </CardContent>
    </CardContainer>
  );
};
