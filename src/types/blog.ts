// Re-export types from web-validators package for consistency
export type {
  BlogPost,
  BlogPostFull,
  BlogPostListResponse,
  BlogPostFilters,
  BlogAuthor,
  BlogImage,
  BlogTag,
  BlogCategory,
  BlogComment,
  GetBlogPostBySlugInput,
  GetBlogPostsInput,
  CreateBlogCommentInput,
  GetBlogCategoriesInput,
  GetBlogTagsInput,
} from "@qco/web-validators";

// Re-export schemas for validation
export {
  blogPostSchema,
  blogPostFullSchema,
  blogPostListResponseSchema,
  blogPostFiltersSchema,
  blogAuthorSchema,
  blogImageSchema,
  blogTagSchema,
  blogCategorySchema,
  blogCommentSchema,
  getBlogPostBySlugSchema,
  getBlogPostsSchema,
  createBlogCommentSchema,
  getBlogCategoriesSchema,
  getBlogTagsSchema,
} from "@qco/web-validators"; 
