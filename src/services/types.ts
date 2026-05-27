// Shapes returned by the NestJS backend (see backend-fiap entities/DTOs).

export interface Post {
  id: string;
  title: string;
  author: string;
  description: string;
  content: string;
  imageUrl: string;
  createdAt: string;
  updatedAt?: string;
}

export interface BlogComment {
  id: string;
  postId: string;
  author: string;
  content: string;
  createdAt: string;
}

export interface AuthUser {
  id: string;
  username: string;
  role: string;
}
