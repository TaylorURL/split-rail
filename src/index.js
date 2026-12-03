import { createElement as h } from 'react'

// No background or text color: every tone mixes from the parent's currentColor, so one bar
// fits light and dark footers. `--tu-accent` is the one color a site may override.
const STYLE = `
[data-taylorurl-bar] {
  --tu-accent: currentColor;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 40px;
  padding: 0 1rem;
  border-top: 1px solid color-mix(in srgb, currentColor 13%, transparent);
  background: transparent;
  font-size: 11px;
  letter-spacing: 0.04em;
  line-height: 1;
}
[data-taylorurl-bar] a {
  color: inherit;
  text-decoration: none;
  opacity: 0.62;
  transition: opacity 200ms ease, color 200ms ease;
}
[data-taylorurl-bar] a:hover,
[data-taylorurl-bar] a:focus-visible {
  opacity: 1;
  color: var(--tu-accent);
}
[data-taylorurl-bar] strong {
  font-weight: 600;
}
[data-taylorurl-bar] [data-tu-right] {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  opacity: 0.62;
  font-variant-numeric: tabular-nums;
}
@media (prefers-reduced-motion: reduce) {
  [data-taylorurl-bar] a {
    transition: none;
  }
}
/* Touch targets are 44px. Padding is given back as negative margin so only the tap area grows;
   the bar goes from 40px to 45px because it cannot be shorter than its links. */
@media (pointer: coarse) {
  [data-taylorurl-bar] {
    min-height: 44px;
  }
  [data-taylorurl-bar] a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    min-height: 44px;
    padding-inline: 0.5rem;
    margin-inline: -0.5rem;
  }
}
`

const HOME = 'https://www.taylorurl.com'
const STATUS = 'https://www.taylorurl.com/status'

function link(key, href, ...children) {
  return h('a', { key, href, target: '_blank', rel: 'noopener noreferrer' }, ...children)
}

// Read the year in Chicago time: a build in UTC would print next year in the last hours of
// December and disagree with the browser that hydrates it.
const ZONE = 'America/Chicago'

function currentYear() {
  return Number(
    new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric' }).format(new Date())
  )
}

/**
 * Render inside the footer element: the bar takes its colors from its parent.
 * @param {{version?: string, year?: number}} props `version` shows when given; `year` overrides the Chicago year.
 */
export default function SplitRail({ version, year } = {}) {
  const right = [
    link('s', STATUS, 'Status'),
    version ? h('span', { key: 'v' }, version) : null,
    h('span', { key: 'y', suppressHydrationWarning: true }, year || currentYear()),
  ].filter(Boolean)

  return h(
    'div',
    { 'data-taylorurl-bar': true },
    h('style', { dangerouslySetInnerHTML: { __html: STYLE } }),
    link('h', HOME, 'Built by ', h('strong', { key: 'm' }, 'TaylorURL')),
    h('div', { 'data-tu-right': true }, right)
  )
}
