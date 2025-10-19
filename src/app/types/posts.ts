// types/posts.ts
export interface Results {
    data: Post[];
  }
  
  export interface Post {
    id: number;
    name: string;
    price: string;
    shop: string;
    created_at: string;
  }