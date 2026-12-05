/**
 * ======================================================================
 * FICHIER : packages/client/ui-sidebar/src/client/HeaderLeadingControls.tsx
 * RÔLE : Contrôles de fenêtre (ouvrir la barre latérale, nouvelle session) pour le shell.leading.
 * EN CLAIR : C'est la barre de contrôles en haut de la fenêtre qui apparaît quand la barre latérale
 *            est masquée. Elle contient le bouton "ouvrir la barre latérale" et, sur Desktop, le
 *            bouton "Nouvelle session". Elle utilise le siège shell.leading du cadre.
 * ENTRÉES : Actions injectées de la barre latérale, hook d'accès distant, locale.
 * SORTIES : Composant React HeaderLeadingControls avec boutons toggle et nouvelle session.
 * DÉPEND DE : @deepseek-ai/dsh-client-ui-primitives, @deepseek-ai/dsh-client-ui-slots, ./contract/slots.ts
 * UTILISÉ PAR : index.ts (enregistrement dans shell.leading)
 * SI TU MODIFIES : Ne pas retirer le contrôle d'ouverture de barre latérale (accès principal quand masquée).
 * NE TOUCHE PAS : Les IDs de raccourcis ('sidebar.left.toggle', 'session.new').
 * COMMENT TESTER : pnpm run test:gui
 * PLAN : Phase 4 (coque trois volets)
 * ======================================================================
 */
/** Window-chrome controls for the fully hidden sidebar (frame shell.leading seat). */
import {
  IconNewChatOutlineRegular, IconPanelLeftOutlineRegular, Tooltip,
} from '@deepseek-ai/dsh-client-ui-primitives'
import type { InjectFace, PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
// Type-only: pulls the frame's shell.leading slot declaration.
import type {} from '@deepseek-ai/dsh-client-ui-layout/client'
import type { SidebarRootInjected } from './contract/slots.ts'
import css from './HeaderLeadingControls.module.css'

/** Full props of the shell.leading occupant. */
export type HeaderLeadingControlsProps =
  PropsRuntime<'shell.leading'>
  & InjectFace<SidebarRootInjected>
  & PropsLocale<'sidebar'>

/**
 * Sidebar-open and New Session controls in the frame's window-chrome seat.
 * The frame mounts this seat for hidden sidebars and owns its placement.
 * Web shows only the sidebar opener; Desktop also retains New Session.
 * @param props - Injected sidebar actions, the global access Hook, and the sidebar locale seat.
 * @returns the sidebar toggle, plus New Session on Desktop while access allows `session/create`.
 */
export function HeaderLeadingControls({
  toggleSidebar, startSession, trackEntryClick, useRemoteAccess, useShortcuts, t,
}: HeaderLeadingControlsProps) {
  // A page whose access snapshot excludes starting a Session keeps only the sidebar toggle here.
  const canStartSession = useRemoteAccess('session/create')
  const desktop = document.documentElement.hasAttribute('data-platform')
  const shortcut = useShortcuts(rows => rows.find(row => row.id === 'sidebar.left.toggle'))
  const newShortcut = useShortcuts(rows => rows.find(row => row.id === 'session.new'))
  return (
    <div className={css.controls}>
      <Tooltip label={t('toggle.open')} shortcutKeys={shortcut?.keys} delayMs={500}>
        <button
          data-sidebar-opener
          type="button"
          className={css.iconButton}
          aria-label={t('toggle.open')}
          aria-keyshortcuts={shortcut?.aria}
          onClick={() => { toggleSidebar() }}
        >
          <IconPanelLeftOutlineRegular size={16} />
        </button>
      </Tooltip>
      {desktop && canStartSession && (
        <Tooltip label={t('session.new.label')} shortcutKeys={newShortcut?.keys} delayMs={500}>
          <button
            type="button"
            className={css.iconButton}
            aria-label={t('session.new.label')}
            aria-keyshortcuts={newShortcut?.aria}
            onClick={() => {
              trackEntryClick({ menu_name: 'new_session', position: 'titlebar' })
              startSession()
            }}
          >
            <IconNewChatOutlineRegular size={16} />
          </button>
        </Tooltip>
      )}
    </div>
  )
}
