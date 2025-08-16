const express = require("express");
const { supabase } = require("../lib/supabase");
const { createPostSchema } = require("../utils/validators");
const router = express.Router();

// Créer une publication
router.post("/", async (req, res) => {
  const parsed = createPostSchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ error: parsed.error.flatten() });

  const payload = parsed.data;
  const { data, error } = await supabase
    .from("posts")
    .insert({
      author_name: payload.author_name,
      author_avatar: payload.author_avatar || null,
      content: payload.content || null,
      image_url: payload.image_url || null,
    })
    .select("*")
    .single();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

// Récupérer un lot aléatoire (10 par défaut), en excluant des IDs déjà vus
router.get("/feed", async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit || "10", 10), 30);
  const exclude = (req.query.exclude || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  let query = supabase
    .from("posts")
    .select("*, like_count:post_likes(count), comment_count:comments(count)")
    .gt("expires_at", new Date().toISOString());

  if (exclude.length) query = query.not("id", "in", `(${exclude.join(",")})`);

  // ORDER BY random via RPC pour éviter les limites de supabase-js sur random()
  const { data, error } = await query.order("created_at", { ascending: false });
  if (error) return res.status(500).json({ error: error.message });

  // Mélange côté serveur pour simuler l’aléatoire stable
  const shuffled = data.sort(() => Math.random() - 0.5).slice(0, limit);
  res.json(shuffled);
});

// Détails d’un post (avec compteurs)
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const { data: post, error } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return res.status(404).json({ error: "Not found" });

  const [{ count: like_count }, { count: comment_count }] = await Promise.all([
    supabase
      .from("post_likes")
      .select("*", { count: "exact", head: true })
      .eq("post_id", id),
    supabase
      .from("comments")
      .select("*", { count: "exact", head: true })
      .eq("post_id", id),
  ]);

  res.json({ ...post, like_count, comment_count });
});

module.exports = router;
