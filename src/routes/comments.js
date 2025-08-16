const express = require("express");
const { supabase } = require("../lib/supabase");
const { createCommentSchema } = require("../utils/validators");
const router = express.Router();

// Créer un commentaire
router.post("/:postId/comments", async (req, res) => {
  const { postId } = req.params;
  const parsed = createCommentSchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ error: parsed.error.flatten() });

  const payload = parsed.data;
  const { data, error } = await supabase
    .from("comments")
    .insert({
      post_id: postId,
      user_id: payload.user_id || null,
      author_name: payload.author_name || null,
      author_avatar: payload.author_avatar || null,
      text: payload.text,
    })
    .select("*")
    .single();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

// Récupérer commentaires (pagination par curseur)
router.get("/:postId/comments", async (req, res) => {
  const { postId } = req.params;
  const limit = Math.min(parseInt(req.query.limit || "20", 10), 50);
  const cursor = req.query.cursor ? parseInt(req.query.cursor, 10) : null; // id du dernier commentaire

  let query = supabase
    .from("comments")
    .select("*")
    .eq("post_id", postId)
    .order("id", { ascending: false })
    .limit(limit);

  if (cursor) query = query.lt("id", cursor);

  const { data, error } = await query;
  if (error) return res.status(500).json({ error: error.message });

  const nextCursor = data.length ? data[data.length - 1].id : null;
  res.json({ items: data, nextCursor });
});

module.exports = router;
