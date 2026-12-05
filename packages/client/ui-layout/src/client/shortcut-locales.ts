/**
 * ======================================================================
 * FICHIER : packages/client/ui-layout/src/client/shortcut-locales.ts
 * RÔLE : Libellés des raccourcis clavier de mise en page (basculer la barre latérale).
 * EN CLAIR : C'est le dictionnaire de traduction pour le raccourci "Toggle left sidebar".
 *            Chaque langue a sa propre entrée, vérifiée contre les clés anglaises.
 * ENTRÉES : Aucune (constantes de chaînes).
 * SORTIES : Objets zh, en, ja, es, fr, de, ru, pt avec le libellé "toggle".
 * DÉPEND DE : aucune
 * UTILISÉ PAR : index.ts (enregistrement des libellés de raccourcis)
 * SI TU MODIFIES : Toute nouvelle langue doit respecter la structure Record<keyof typeof en, string>.
 * NE TOUCHE PAS : La clé 'toggle' partagée par tous les dictionnaires.
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets)
 * ======================================================================
 */
/** Layout command labels. */
export const zh = { toggle: '展开／收起左侧栏' }
/** English labels for the same layout commands. */
export const en: Record<keyof typeof zh, string> = { toggle: 'Toggle left sidebar' }

/** Japanese copy, checked against the English keys. */
export const ja = {
  'toggle': '左サイドバーを切り替え',
} satisfies Record<keyof typeof en, string>

/** Spanish dictionary, checked against the English keys. */
export const es = { toggle: 'Alternar barra lateral izquierda' } satisfies Record<keyof typeof en, string>

/** French dictionary, checked against the English keys. */
export const fr = { toggle: 'Basculer la barre latérale gauche' } satisfies Record<keyof typeof en, string>

/** German dictionary, checked against the English keys. */
export const de = { toggle: 'Linke Seitenleiste umschalten' } satisfies Record<keyof typeof en, string>

/** Russian dictionary, checked against the English keys. */
export const ru = { toggle: 'Переключить левую боковую панель' } satisfies Record<keyof typeof en, string>

/** Portuguese dictionary, checked against the English keys. */
export const pt = { toggle: 'Alternar barra lateral esquerda' } satisfies Record<keyof typeof en, string>
