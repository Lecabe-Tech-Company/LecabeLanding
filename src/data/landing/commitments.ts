export interface Commitment {
  title: string
  text: string
  /** Closing sentence that gets shorter on phones. */
  closing?: { full: string; short: string }
}

export const commitments: Commitment[] = [
  {
    title: 'A automação é da sua empresa',
    text: 'Depois da quitação, o que desenvolvemos para você é seu.',
    closing: {
      full: 'Se um dia trocar de fornecedor, outra equipe continua. Peças que a Lecabe já tinha, código aberto e serviços de terceiros seguem as próprias licenças.',
      short:
        'Peças que a Lecabe já tinha, código aberto e serviços de terceiros seguem as próprias licenças.'
    }
  },
  {
    title: 'Prazo só depois de entender o processo',
    text: 'Antes disso, qualquer data seria um palpite.'
  },
  {
    title: 'As exceções continuam com a sua equipe',
    text: 'A automação faz o repetitivo e chama uma pessoa quando algo foge da regra.'
  },
  { title: 'Se não valer automatizar, dizemos', text: 'Mesmo que a conversa termine sem projeto.' }
]
