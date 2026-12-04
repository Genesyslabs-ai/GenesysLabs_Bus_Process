---
name: interactive-workflow-review
description: Refine an existing editable workflow or relational dashboard from review feedback. Use for linked views, stage inspectors, subprocess flow layouts and semantic palette iterations; complements visual-html-briefing rather than replacing its initial design workflow.
---

# Interactive workflow review

Use the existing model, visual language and review feedback as constraints. These lessons apply across projects; palette values, business names and example route policies belong in project data.

## Give each view a distinct job

If two views expose the same records, editor and task, prefer modes within one view with shared filters. Keep a separate view when it answers a different question or enables a different task. Exception handling adds value as context beside a lifecycle; repeating route-definition cards in another screen usually does not.

## Keep relational context explicit

Use one selected-record state for a map and its inspector. If comparison needs independent selections, label them as source and comparison rather than silently mixing records. Highlighting a related destination should not replace the source record being edited.

When a summary uses aliases for canonical records, show a stable identifier and recognizable canonical name before click. Linked highlighting should work through keyboard focus and touch selection as well as hover. Do not rely on color alone to explain relationships.

## Distinguish modes, filters and contextual tools

Give map modes the strongest button hierarchy; group secondary tools near the mode they affect. A contextual tool need not become another main view. For binary popup/pinned presentation, prefer one pin toggle with a tooltip, accessible name and `aria-pressed` state. Keep its meaning consistent in toolbar and inspector.

## Preserve edit transactions across presentation changes

Popup/pin switches and map expansion must preserve stage and subprocess drafts. Mount one editor form at a time; save/cancel must operate on the selected source record exactly once. Test cancellation of a dirty navigation or edition switch, not only successful saves.

## Keep flow semantics when fitting the pane

Routine sequence, alternative/combinable choices and conditional work need different connectors. Preserve these meanings when wrapping a sequence into rows; numbers and directional arrows should explain the reading order. Prefer readable cards and vertical pane scrolling to a clipped horizontal strip. Global fit on a large graph shows structure; provide zoom and stage focus rather than claiming every label is readable at once. Do not infer topology solely from editable display names.

## Add color through meaning and reversible comparison

Use reusable dark-surface, border and foreground tokens. Assign accents to stable categories or explicit states; keep category colors separate from approval/status semantics. Text labels must retain the meaning without color. Check foreground/surface contrast in actual usage.

When a reviewer likes a design but is uncertain about a palette, preserve a runnable snapshot and compare the same features/data with a cosmetic variant. Promote the accepted variant to the main entry, archive the other and preserve old links. Distinguish UI version from data-schema version and explain whether saved drafts are shared.
