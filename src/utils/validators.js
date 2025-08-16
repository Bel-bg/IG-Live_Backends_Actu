const { z } = require("zod");

const createPostSchema = z.object({
  author_name: z.string().min(1),
  author_avatar: z.string().url().optional().or(z.literal("")),
  content: z.string().max(1000).optional().or(z.literal("")),
  image_url: z.string().url().optional(),
});

const likeSchema = z.object({ user_id: z.string().min(1) });

const createCommentSchema = z.object({
  user_id: z.string().min(1).optional(),
  author_name: z.string().min(1).optional(),
  author_avatar: z.string().url().optional(),
  text: z.string().min(1).max(1000),
});

module.exports = { createPostSchema, likeSchema, createCommentSchema };
