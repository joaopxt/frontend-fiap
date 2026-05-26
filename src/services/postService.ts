import { api } from './api';
import { MOCK_POSTS, INITIAL_COMMENTS } from './mockData';
import type { Post, BlogComment } from './mockData';

export type { Post, BlogComment };

// Initialize localStorage if empty
const initLocalData = () => {
  if (!localStorage.getItem('posts')) {
    localStorage.setItem('posts', JSON.stringify(MOCK_POSTS));
  }
  if (!localStorage.getItem('comments')) {
    localStorage.setItem('comments', JSON.stringify(INITIAL_COMMENTS));
  }
};

initLocalData();

// LocalStorage helpers (Fallback)
const getLocalPosts = (): Post[] => JSON.parse(localStorage.getItem('posts') || '[]');
const saveLocalPosts = (posts: Post[]) => localStorage.setItem('posts', JSON.stringify(posts));
const getLocalComments = (): BlogComment[] => JSON.parse(localStorage.getItem('comments') || '[]');
const saveLocalComments = (comments: BlogComment[]) => localStorage.setItem('comments', JSON.stringify(comments));

export const PostService = {
  getPosts: async (): Promise<Post[]> => {
    try {
      const response = await api.get('/posts');
      return response.data;
    } catch (error) {
      console.warn('Backend API unavailable. Falling back to local data.', error);
      return getLocalPosts();
    }
  },

  getPost: async (id: string): Promise<Post | undefined> => {
    try {
      const response = await api.get(`/posts/${id}`);
      return response.data;
    } catch (error) {
      console.warn(`Backend API failed to get post ${id}. Falling back to local data.`, error);
      return getLocalPosts().find((p) => p.id === id);
    }
  },

  createPost: async (postData: Omit<Post, 'id' | 'createdAt'>): Promise<Post> => {
    try {
      const response = await api.post('/posts', postData);
      return response.data;
    } catch (error) {
      console.warn('Backend API failed to create post. Saving locally.', error);
      const newPost: Post = {
        ...postData,
        id: String(Date.now()),
        createdAt: new Date().toISOString(),
      };
      const posts = getLocalPosts();
      posts.unshift(newPost);
      saveLocalPosts(posts);
      return newPost;
    }
  },

  updatePost: async (id: string, postData: Partial<Post>): Promise<Post> => {
    try {
      const response = await api.put(`/posts/${id}`, postData);
      return response.data;
    } catch (error) {
      console.warn(`Backend API failed to update post ${id}. Updating locally.`, error);
      const posts = getLocalPosts();
      const index = posts.findIndex((p) => p.id === id);
      if (index === -1) throw new Error('Post not found');
      
      const updatedPost = { ...posts[index], ...postData };
      posts[index] = updatedPost;
      saveLocalPosts(posts);
      return updatedPost;
    }
  },

  deletePost: async (id: string): Promise<void> => {
    try {
      await api.delete(`/posts/${id}`);
    } catch (error) {
      console.warn(`Backend API failed to delete post ${id}. Deleting locally.`, error);
      const posts = getLocalPosts().filter((p) => p.id !== id);
      saveLocalPosts(posts);
    }
  },

  getComments: async (postId: string): Promise<BlogComment[]> => {
    try {
      const response = await api.get(`/posts/${postId}/comments`);
      return response.data;
    } catch (error) {
      console.warn(`Backend API failed to fetch comments for post ${postId}. Falling back to local data.`, error);
      return getLocalComments().filter((c) => c.postId === postId);
    }
  },

  addComment: async (postId: string, author: string, content: string): Promise<BlogComment> => {
    try {
      const response = await api.post(`/posts/${postId}/comments`, { author, content });
      return response.data;
    } catch (error) {
      console.warn(`Backend API failed to add comment to post ${postId}. Saving locally.`, error);
      const newComment: BlogComment = {
        id: String(Date.now()),
        postId,
        author,
        content,
        createdAt: new Date().toISOString(),
      };
      const comments = getLocalComments();
      comments.push(newComment);
      saveLocalComments(comments);
      return newComment;
    }
  },
};
