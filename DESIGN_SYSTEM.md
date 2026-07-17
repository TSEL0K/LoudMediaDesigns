# Design System Documentation

## Loud Media & Designs - Design Guidelines

This document outlines the design system, components, and patterns used throughout the website.

## Typography

### Font Families

- **Body Text**: Manrope (400, 500, 600, 700, 800)
  - Primary font for all body copy and UI elements
  - Clean, modern, geometric sans-serif

- **Accent/Italic**: Playfair Display (600, 700 - italic)
  - Used for emphasis in headers (e.g., "Noticed" in hero)
  - Premium serif font for sophisticated accents

- **Monospace**: DM Mono (400, 500)
  - Used sparingly for technical elements

### Type Scale

```
H1: clamp(2.9rem, 5.4vw, 5.3rem)    // Hero headline
H2: clamp(1.45rem, 2.1vw, 2rem)     // Section headings
H3: 1.25rem                           // Card titles
H4: 1.05rem                           // Metric labels
Body: 0.95-1.02rem                    // Body copy
Small: 0.8-0.95rem                    // Labels, meta text
XSmall: 0.74-0.76rem                  // Eyebrows, tags

Line Height:
- Headings: 0.9 - 1.1
- Body: 1.55
- Compact: 1.08
```

## Color System

### Primary Palette

| Variable | Hex | Usage |
|----------|-----|-------|
| `--bg` | #070707 | Page background |
| `--surface` | #101010 | Card/surface backgrounds |
| `--surface-2` | #171717 | Secondary surface (tags) |
| `--accent` | #ff5b26 | Primary action, emphasis |
| `--accent-deep` | #d84a1f | Hover state for accent |
| `--ink` | #f5efe7 | Primary text |
| `--muted` | #a09a92 | Secondary text, disabled |
| `--line` | #2b2926 | Borders, dividers |

### Color Combinations

**Text on Dark**
- Primary: `--ink` (#f5efe7) on `--bg` - 14:1 contrast ratio ✅
- Secondary: `--muted` (#a09a92) on `--bg` - 7:1 contrast ratio ✅
- Accent: `--accent` (#ff5b26) on `--bg` - 6.5:1 contrast ratio ✅

**Interactive Elements**
- Button Primary: `--accent` text on `--accent` background
- Button Ghost: `--ink` text on transparent, `--line` border
- Links: `--accent` with hover state

## Component Library

### Buttons

#### Primary Button
```css
Background: var(--accent)
Color: white
Padding: 0.95rem 1.4rem
Border-radius: 999px
Font-weight: 700
Box-shadow: 0 20px 40px rgba(255, 91, 38, 0.25)

Hover:
- Background: var(--accent-deep)
- Transform: translateY(-3px)
- Box-shadow: 0 25px 50px rgba(255, 91, 38, 0.35)
```

#### Ghost Button
```css
Background: transparent
Border: 1.5px solid var(--line)
Color: var(--ink)
Padding: 0.95rem 1.4rem
Border-radius: 999px

Hover:
- Border-color: var(--accent)
- Color: var(--accent)
- Box-shadow: 0 0 0 1px rgba(255, 91, 38, 0.1)
```

### Cards

#### Service Card
```css
Padding: 1.5rem
Border: 1px solid var(--line)
Border-radius: 1.2rem
Background: linear-gradient(135deg, rgba(255,255,255,0.02), rgba(255,91,38,0.04))

Hover:
- Border-color: rgba(255, 91, 38, 0.4)
- Background: linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,91,38,0.08))
- Box-shadow: 0 12px 32px rgba(255, 91, 38, 0.1)
- Transform: translateY(-6px)
```

#### Project Card
```css
Padding: 1.5rem
Min-height: 280px
Border: 1px solid var(--line)
Border-radius: 1.2rem
Background: linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,91,38,0.06))

Hover:
- Border-color: rgba(255, 91, 38, 0.4)
- Background: linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,91,38,0.1))
- Box-shadow: 0 16px 40px rgba(255, 91, 38, 0.12)
- Transform: translateY(-5px)
```

### Form Elements

#### Input/Textarea
```css
Border: 1.5px solid var(--line)
Border-radius: 1rem
Padding: 0.95rem 1rem
Background: rgba(255,255,255,0.04)
Color: var(--ink)
Font: inherit
Font-size: 0.95rem

Focus:
- Border-color: var(--accent)
- Background: rgba(255,255,255,0.06)
- Box-shadow: 0 0 0 3px rgba(255, 91, 38, 0.1)
- Outline: none
```

### Navigation

#### Nav Link
```css
Font-size: 0.95rem
Color: var(--muted)
Transition: all 200ms ease

Hover:
- Color: var(--accent)
```

#### Nav CTA Button
```css
Border: 1.5px solid var(--line)
Padding: 0.75rem 1.1rem
Border-radius: 999px
Font-size: 0.92rem
Font-weight: 700
Background: rgba(255,255,255,0.02)

Hover:
- Border-color: var(--accent)
- Color: var(--accent)
- Background: rgba(255, 91, 38, 0.08)
- Box-shadow: 0 8px 20px rgba(255, 91, 38, 0.15)
```

## Spacing System

```
XS: 0.25rem (4px)
S:  0.5rem  (8px)
M:  1rem    (16px)
L:  1.5rem  (24px)
XL: 2rem    (32px)
2XL: 2.5rem (40px)
3XL: 3.4rem (54px)
4XL: 3.6rem (58px)
```

## Grid System

### Container
- Max-width: 1160px
- Padding: 0 2rem (responsive)
- Margin: 0 auto

### Grid Layouts

| Breakpoint | Service Grid | Project Grid | Other |
|-----------|-------------|--------------|-------|
| Desktop (>840px) | 3 columns | 2 columns | - |
| Tablet (≤840px) | 2 columns | 1 column | - |
| Mobile (≤640px) | 1 column | 1 column | Stack all |

## Animations

### Easing Functions

```js
Standard: cubic-bezier(0.23, 1, 0.320, 1)
Out: cubic-bezier(0.25, 0.46, 0.45, 0.94)
In-Out: cubic-bezier(0.645, 0.045, 0.355, 1)
```

### Timing

- Fast: 200ms (hover effects, small interactions)
- Medium: 300ms (card animations, transitions)
- Slow: 800ms (page load animations)

### Common Animations

**Fade In**
```js
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 0.8 }}
```

**Slide Up**
```js
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8, ease: "easeOut" }}
```

**Hover Lift**
```js
whileHover={{ y: -5 }}
transition={{ duration: 0.2 }}
```

**Stagger Container**
```js
variants={containerVariants}
initial="hidden"
whileInView="visible"
viewport={{ once: true, amount: 0.2 }}
```

## Shadows

```css
Shadow-Accent: 0 20px 40px rgba(255, 91, 38, 0.25)
Shadow-Accent-Hover: 0 25px 50px rgba(255, 91, 38, 0.35)
Shadow-Accent-Card: 0 12px 32px rgba(255, 91, 38, 0.1)
Shadow-Dark-Lg: 0 18px 54px rgba(0, 0, 0, 0.24)
```

## Borders

```css
Border-Color-Primary: var(--line)
Border-Color-Hover: rgba(255, 91, 38, 0.4)
Border-Radius-Small: 0.95rem
Border-Radius-Medium: 1.2rem
Border-Radius-Full: 999px
Border-Width-Default: 1px
Border-Width-Thick: 1.5px
```

## Opacity Scale

```css
Subtle: 0.02 - 0.06 (backgrounds)
Light: 0.08 - 0.15 (hover states)
Medium: 0.2 - 0.3 (focus states)
Dark: 0.4+ (borders on hover)
```

## Responsive Breakpoints

```
Mobile: 0 - 640px
Tablet: 641px - 840px
Desktop: 841px+
```

## Performance Considerations

- Use `will-change` sparingly
- Optimize Framer Motion with `viewport={{ once: true }}`
- Debounce scroll listeners
- Use CSS variables for theme consistency
- Minimize repaints during animations

## Accessibility Guidelines

- Maintain 4.5:1 contrast ratio minimum
- Use semantic HTML
- Include aria-labels for interactive elements
- Ensure keyboard navigation works
- Support reduced motion preferences
- Test with screen readers

## Best Practices

1. **Consistency**: Use the color palette, spacing, and typography system
2. **Performance**: Animate only necessary properties (transform, opacity)
3. **Accessibility**: Always consider contrast and readability
4. **Flexibility**: Use CSS variables for maintainability
5. **Simplicity**: Avoid over-animating; prefer subtle, purposeful motion
