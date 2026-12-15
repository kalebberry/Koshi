# Interaction and state

Vaelis does not implement these behaviors. The application must provide them.

- Input: support declared keyboard, pointer, touch or controller modes. Use native buttons for actions; provide a visible focus indicator and predictable keyboard order. Controller navigation requires application logic, explicit directional relationships and testing with actual hardware where possible. Do not claim controller support from CSS alone.
- Distinguish focused, selected, equipped, unavailable, locked, loading, empty, error and confirmation states. Never rely on color alone. Explain disabled actions when useful.
- Keep focus stable when lists update; restore it after closing dialogs or returning from detail views. Avoid keyboard traps. Use semantic headings and labels; announce important dynamic updates without excessive chatter.
- Compare current and proposed stats with signs and labels, not just red/green. Make destructive or irreversible actions deliberate; allow cancellation where applicable.
- Keep critical HUD information readable over changing backgrounds. Provide adjustable text, contrast and motion options when appropriate; respect reduced-motion preferences in web prototypes.
- Test long localized labels, large text, empty/full inventories, unavailable actions, rapid input, and changing viewport dimensions. For HUDs test busy gameplay backgrounds and safe areas. For menus test complete input paths and back navigation.
- Use native CSS/JS or project framework for behavior; do not invent Vaelis state attributes. Report unimplemented functionality honestly.

Visual critique and technical checks are separate. See [Editorial critique](../editorial/critique.md) and [Compose and Refine](../workflows/compose-and-refine.md).
