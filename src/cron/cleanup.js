const cron = require("node-cron");
const { createClient } = require("@supabase/supabase-js");

// Supabase config
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE
);

// Fonction de purge
async function purgeOldPosts() {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 14); // 14 jours en arrière

  // Supprime les posts expirés
  const { error } = await supabase
    .from("publications")
    .delete()
    .lt("created_at", cutoff.toISOString());

  if (error) {
    console.error("Erreur purge:", error);
  } else {
    console.log("✅ Purge exécutée avec succès");
  }
}

// Planifier la tâche : tous les jours à minuit
cron.schedule("0 0 * * *", purgeOldPosts);

module.exports = purgeOldPosts;
