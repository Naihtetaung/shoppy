import { create } from "zustand";
import {
  getPosts,
  createPost,
  editPost,
  deletePost,
  getSingle,
} from "@/services/postServices";
import { Post } from "@/app/types/posts"
import client from "@/api/client";
import debounce from "lodash.debounce";

interface PostState {
  isLoading: boolean;
  searchQuery: string;
  post: Post | null;
  posts: Post[];
  totalPosts: number;
  isModalOpen: boolean;
  selectedPostId: number | null;
  searchPosts: (query: string) => void;
  fetchPosts: () => Promise<void>;
  fetchSinglePost: (id: number) => Promise<void>;
  addPost: (post: Post) => Promise<void>;
  editPost: (id: number, name: string, price: string) => Promise<void>;
  removePost: (id: number) => Promise<void>;
  getTotalPosts: () => void;
  openModal: (id: number) => void;
  closeModal: () => void;
  setPosts: (posts: Post[]) => void;
  debouncedSearch: (query: string) => void;
}

export const usePostStore = create<PostState>((set, get) => ({
  isLoading: false,
  searchQuery: "",
  post: null,
  posts: [],
  totalPosts: 0,
  isModalOpen: false,
  selectedPostId: null,

  getTotalPosts: () => {
    set((state) => ({
      totalPosts: state.posts.length,
    }));
  },

  debouncedSearch: debounce(async (query: string) => {
    try {
      set({ isLoading: true });
      const { data, error } = await client
        .from("posts")
        .select("*")
        .ilike("name", `%${query}%`)
        .order("created_at", { ascending: false });

      if (error) throw error;

      set({ posts: data || [], isLoading: false });
    } catch (err) {
      console.error("Search failed:", err);
      set({ posts: [], isLoading: false });
    }
  }, 300),

  searchPosts: (query: string) => {
    set({ searchQuery: query });
    get().debouncedSearch(query); // call the debounced function
  },

  fetchPosts: async () => {
    set({ isLoading: true });
  
    try {
      const { data, error, count } = await client
        .from("posts")
        .select("*", { count: "exact" })
        .order("created_at", { ascending: false });
  
      if (error) throw error;
      set({
        posts: data as Post[],
        totalPosts: count || 0,
      });
    } catch (err) {
      console.error("Error fetching posts:", err);
      set({
        posts: [],
        totalPosts: 0,
      });
    } finally {
      set({ isLoading: false });
    }
  },  

  fetchSinglePost: async (id: number) => {
    const result = await getSingle(id);
    const post = result?.data ?? null;

    set({ post });
  },

  addPost: async (post: Post) => {
    set({ isLoading: true });
    try {
      const { data, error } = await client
        .from("posts")
        .insert(post)
        .single();

      if (error) throw error;

      const newPost = data?.[0];
      if (newPost) {
        set((state) => ({
          posts: [...state.posts, newPost],
        }));
        get().getTotalPosts();
      }
    } catch (err) {
      console.error("Error adding post:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  editPost: async (id: number, name: string, price: string) => {
    set({ isLoading: true });
    const updatedPost = { name, price };
    try {
      const { data, error } = await client
        .from("posts")
        .update(updatedPost)
        .eq("id", id)
        .select()
        .single();
  
      if (error) throw error;
  
      if (data) {
        set((state) => ({
          posts: state.posts.map((post) =>
            post.id === data.id ? data : post
          ),
        }));
        get().getTotalPosts();
      }
    } catch (err) {
      console.error("Error editing post:", err);
    } finally {
      set({ isLoading: false });
    }
  },

  removePost: async (id: number) => {
    set({ isLoading: true });
    try {
      const { error } = await client.from("posts").delete().eq("id", id);
      if (error) throw error;
      set((state) => ({
        posts: state.posts.filter((post) => post.id !== id),
      }));
      get().getTotalPosts?.();
      console.log(`Post with ID ${id} deleted successfully`);
    } catch (err) {
      console.error("Error deleting post:", err);
    } finally {
      set({ isLoading: false });
    }
  },
  

  openModal: (id: number) => {
    set({ isModalOpen: true, selectedPostId: id });
  },

  closeModal: () => {
    set({ isModalOpen: false, selectedPostId: null });
  },

  setPosts: (posts: Post[]) => {
    set({ posts });
  },
}));