import { useWhatsapp } from '@/composables/useWhatsapp'

const { whatsappLink, whatsappNumber } = useWhatsapp()

export const contact = {
  email: 'contato@lecabe.com.br',
  phoneLabel: '+55 11 99413-2821',
  whatsappUrl: `https://wa.me/${whatsappNumber}`,
  founderLinkedin: 'https://www.linkedin.com/in/patrick-bonaretti-grilanda',
  companyLinkedin: 'https://www.linkedin.com/company/lecabe/',
  companyInstagram: 'https://www.instagram.com/_lecabe/'
} as const

/** Opens an e-mail to the company, with the subject already written when there is one. */
export const mailLink = (subject?: string): string =>
  `mailto:${contact.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`

/** WhatsApp conversations the landing opens, each with its first message already written. */
export const whatsappLinks = {
  general: whatsappLink('Olá! Quero conversar sobre um processo da minha empresa.'),
  otherProcess: whatsappLink(
    'Olá! Quero conversar sobre um processo que não está nos exemplos do site.'
  ),
  question: whatsappLink('Olá! Tenho uma dúvida sobre automação de processos.'),
  accessibility: whatsappLink('Olá! Encontrei uma barreira de acessibilidade no site.')
} as const
