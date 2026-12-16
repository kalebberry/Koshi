# Screen composition patterns

| Screen | Primary player task | Spatial strategy |
| --- | --- | --- |
| Equipment | Compare and equip | List / character / details; 3:5:4 starting hypothesis |
| Inventory | Find and manage items | Repeated equal slots or list; selected detail region; stable capacity indicator |
| Character select | Compare and choose | Portrait anchor, roster, concise stats and confirm action |
| Skill tree | Understand dependencies | Native SVG or graph renderer for edges and pan/zoom; Vaelis for surrounding panels |
| Quest journal | Find objective | List and detail, with active objective prominent |
| Dialogue | Read and choose | Protect speaker and scene; readable text and clear choices |
| Combat HUD | Act under pressure | Edge anchors, central gameplay visibility; native positioning for overlays |
| Settings | Change preferences | Predictable grouped rows; clear labels, values and reset/apply behavior |

## Composition decisions
- Separate diegetic (world-integrated), non-diegetic (overlay), and hybrid presentation according to the game, not fashion.
- Choose density based on frequency of use and time pressure. A tactical inventory may benefit from equal repeated cells; a narrative menu may benefit from a dominant illustration.
- Keep stable landmarks across related screens. Distinguish persistent, contextual and transient information.
- Preserve safe areas, readable text, and critical action visibility across aspect ratios. For browser prototypes use responsive containers and native CSS positioning where appropriate; do not assume a fixed 1920x1080 canvas.
- At narrow widths recompose panels or use explicit drill-down navigation with a reliable back path. Do not simply shrink all text.
- Use project styling for textures, ornament, typography and motion; do not invent Vaelis attributes.
