# Design system specification

Fonts: Vazirmatn (Persian), Inter (Latin), Cormorant Garamond (wordmark, English headings).

## Colour and contrast (measured, WCAG ratio)
| Pair | Ratio | Use |
|---|---|---|
| #C9A66B on #FFFCF7 | 2.24 | decoration only, never text |
| #A7864D on #FFFCF7 | 3.33 | large graphics only |
| #7F6232 on #FFFCF7 | 5.55 | gold text in light mode |
| #FFFFFF on #8A6A35 | 5.01 | primary button, light |
| #C9A66B on #141414 | 8.03 | gold text in dark mode |
| #141414 on #C9A66B | 8.03 | primary button, dark |

Spacing: 4–128 px scale. Radius: 8 / 12 / 20 px. Motion: 150–300 ms, disabled under
`prefers-reduced-motion`. Touch targets ≥ 44 px on primary actions.
