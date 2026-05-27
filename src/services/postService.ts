import { api } from './api';
import type { Post, BlogComment } from './types';

export type { Post, BlogComment };

export const PostService = {
  // GET /posts (optionally ?search= for server-side filtering on title/author/description/content)
  getPosts: async (search?: string): Promise<Post[]> => {
    const response = await api.get<Post[]>('/posts', {
      params: search?.trim() ? { search: search.trim() } : undefined,
    });
    return response.data;
  },

  // GET /posts/:id
  getPost: async (id: string): Promise<Post> => {
    const response = await api.get<Post>(`/posts/${id}`);
    return response.data;
  },

  // POST /posts (requires JWT)
  createPost: async (postData: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>): Promise<Post> => {
    const response = await api.post<Post>('/posts', postData);
    return response.data;
  },

  // PUT /posts/:id (requires JWT)
  updatePost: async (id: string, postData: Partial<Post>): Promise<Post> => {
    const response = await api.put<Post>(`/posts/${id}`, postData);
    return response.data;
  },

  // DELETE /posts/:id (requires JWT, returns 204)
  deletePost: async (id: string): Promise<void> => {
    await api.delete(`/posts/${id}`);
  },

  // GET /posts/:id/comments
  getComments: async (postId: string): Promise<BlogComment[]> => {
    const response = await api.get<BlogComment[]>(`/posts/${postId}/comments`);
    return response.data;
  },

  // POST /posts/:id/comments
  addComment: async (postId: string, author: string, content: string): Promise<BlogComment> => {
    const response = await api.post<BlogComment>(`/posts/${postId}/comments`, { author, content });
    return response.data;
  },
};
