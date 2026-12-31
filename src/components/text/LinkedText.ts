import { h, type FunctionalComponent } from 'vue'
import { RouterLink } from 'vue-router'

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g

const renderLink = (label: string, address: string) => {
  if (address.startsWith('/')) return h(RouterLink, { to: address }, () => label)
  const newTab = address.startsWith('https:')
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}
  return h('a', { href: address, ...newTab }, label)
}

/** Renders a text whose links are written as `[label](address)`. */
const LinkedText: FunctionalComponent<{ text: string }> = ({ text }) => {
  // The two groups of the pattern put label and address after each piece of plain text.
  const pieces = text.split(LINK)
  return pieces.map((piece, index) => {
    const position = index % 3
    if (position === 1) return renderLink(piece, pieces[index + 1])
    return position === 0 ? piece : null
  })
}

LinkedText.props = { text: { type: String, required: true } }

export default LinkedText
