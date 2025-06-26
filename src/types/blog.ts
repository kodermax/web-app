export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  contentPlain: string;
  publishedAt: Date;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  isFeatured: boolean;
  isSticky: boolean;
  allowComments: boolean;
  createdAt: Date;
  updatedAt: Date;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  canonicalUrl?: string;
  author: {
    id: string;
    name: string;
    email: string;
  } | null;
  featuredImage: {
    id: string;
    url: string;
    name: string;
  } | null;
  ogImage: {
    id: string;
    url: string;
    name: string;
  } | null;
  tags: Array<{
    id: string;
    name: string;
    slug: string;
    color?: string;
  }>;
  categories: Array<{
    id: string;
    name: string;
    slug: string;
    description?: string;
  }>;
  comments: Array<{
    id: string;
    content: string;
    authorName: string;
    authorEmail: string;
    authorWebsite?: string;
    createdAt: Date;
  }>;
}

export interface BlogPostListResponse {
  posts: BlogPost[];
  totalCount: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface BlogPostFilters {
  page?: number;
  limit?: number;
  categoryId?: string;
  tagId?: string;
  search?: string;
  sortBy?: "createdAt" | "publishedAt" | "title" | "viewCount";
  sortOrder?: "asc" | "desc";
} 