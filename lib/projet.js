// Le nom de l'application, et les tables de la base. Claude garde cette liste à jour : la page /sante s'en sert.
export const PROJET = {
  nom: "Rapports contrôlés",
  tables: ["rapports"],
  droit: "a_une_equipe" // qui peut interroger Claude : une fonction écrite dans supabase/schema.sql. Ne pas changer.
};
