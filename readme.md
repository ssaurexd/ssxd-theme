# SSXD Theme

An Ayu-inspired color theme for Visual Studio Code and compatible editors such as Antigravity.

## Variants

- **SSXD Theme**: the original, unchanged theme.
- **SSXD Theme Dark**: a soft dark gray background with muted accents.
- **SSXD Theme Light**: a warm off-white background with darker accents.
- **SSXD Theme Dark Colorful**: the same dark interface with more saturated, distinct syntax colors.
- **SSXD Theme Light Colorful**: the same light interface with more saturated, distinct syntax colors.
- **SSXD Theme Sage**: warm charcoal surfaces with quiet sage-green accents and softly differentiated syntax.
- **SSXD Theme Slate**: neutral blue-gray surfaces with restrained slate-blue accents and low-glare syntax colors.

All variants retain the original TextMate syntax scopes and use a minimum 4.5:1 contrast ratio for their foreground colors against the normal editor background, including comments. Semantic highlighting and user customizations may change the displayed colors. This is a targeted readability check, not a claim that the entire interface conforms to WCAG.

## Installation

1. Install **SSXD Theme** from your editor's extensions marketplace.
2. Open the color theme selector (`Ctrl+K`, then `Ctrl+T`, or `Cmd+K`, then `Cmd+T` on macOS).
3. Choose one of the SSXD Theme variants.

## Visual comfort

There is no universally more comfortable light or dark mode. A [tablet study](https://pmc.ncbi.nlm.nih.gov/articles/PMC12027292/) found no significant difference in reported visual fatigue between the two modes, though other measured outcomes differed. These palettes are design choices, not a medical treatment or a guarantee against eye strain.

The syntax contrast target follows the [WCAG minimum for normal text](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Adjust screen brightness to your surroundings, avoid reflections ([OSHA](https://www.osha.gov/etools/computer-workstations/workstation-environment)), and take regular breaks: the [American Academy of Ophthalmology](https://www.aao.org/blue-light) suggests looking 20 feet away for 20 seconds every 20 minutes. Choose whichever variant feels most comfortable in your lighting.

## Example

### Original

![Original SSXD Theme example](example/code-original.png)

### Dark variants

| SSXD Theme Dark | SSXD Theme Dark Colorful |
| --- | --- |
| ![SSXD Theme Dark example](example/code-dark.png) | ![SSXD Theme Dark Colorful example](example/code-dark-colorful.png) |

### Light variants

| SSXD Theme Light | SSXD Theme Light Colorful |
| --- | --- |
| ![SSXD Theme Light example](example/code-light.png) | ![SSXD Theme Light Colorful example](example/code-light-colorful.png) |

### Sage and Slate

Both variants recolor the complete interface and syntax palette while retaining the original theme structure.

| SSXD Theme Sage | SSXD Theme Slate |
| --- | --- |
| ![SSXD Theme Sage example](example/code-sage.png) | ![SSXD Theme Slate example](example/code-slate.png) |

## Contributing

Issues and pull requests are welcome.

Run the theme checks with `node --test test/themes.test.js` (Node.js 18 or newer).

## License

MIT License
