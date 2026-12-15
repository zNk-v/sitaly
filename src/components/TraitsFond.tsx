/**
 * Le fond des titres de section et du hero (15/12/2026) : un halo violet
 * lumineux, qui entre par un bord de l'écran et change de côté d'une section à
 * l'autre. Un seul violet, celui du logo : Teddy a écarté le mélange bleu,
 * violet, rose, puis les petits points. Le dessin est dans styles.css (.halo).
 */
export function TraitsFond() {
  return <div aria-hidden="true" className="halo pointer-events-none" />;
}
