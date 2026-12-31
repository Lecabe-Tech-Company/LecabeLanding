import { h, type FunctionalComponent } from 'vue'

/** Renders a text keeping "e-mail" on one line, since browsers may break it at the hyphen. */
const NoWrapEmail: FunctionalComponent<{ text: string }> = ({ text }) =>
  text
    .split(/(e-mails?)/)
    .map((part, index) => (index % 2 ? h('span', { class: 'nowrap' }, part) : part))

NoWrapEmail.props = { text: { type: String, required: true } }

export default NoWrapEmail
