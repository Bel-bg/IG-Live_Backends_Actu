
const express = require('express');
const { supabase } = require('../lib/supabase');
const { likeSchema } = require('../utils/validators');
const router = express.Router();

// Like
router.post('/:postId/like', async (req, res) => {
const { postId } = req.params;
const parsed = likeSchema.safeParse(req.body);
if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

const { user_id } = parsed.data;
const { error } = await supabase.from('post_likes').insert({ post_id: postId, user_id });
if (error && !error.message.includes('duplicate')) {
return res.status(500).json({ error: error.message });
}
const { count } = await supabase
.from('post_likes')
.select('\*', { count: 'exact', head: true })
.eq('post_id', postId);
res.json({ ok: true, like_count: count });
});

// Unlike
router.delete('/:postId/like', async (req, res) => {
const { postId } = req.params;
const parsed = likeSchema.safeParse(req.body);
if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

const { user_id } = parsed.data;
const { error } = await supabase.from('post_likes').delete().eq('post_id', postId).eq('user_id', user_id);
if (error) return res.status(500).json({ error: error.message });

const { count } = await supabase
.from('post_likes')
.select('\*', { count: 'exact', head: true })
.eq('post_id', postId);
res.json({ ok: true, like_count: count });
});

// Compteur
router.get('/:postId/likes/count', async (req, res) => {
const { postId } = req.params;
const { count, error } = await supabase
.from('post_likes')
.select('\*', { count: 'exact', head: true })
.eq('post_id', postId);
if (error) return res.status(500).json({ error: error.message });
res.json({ like_count: count });
});

module.exports = router;