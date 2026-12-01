// Dados da nutricionista. Tudo que for [preencher] vem da cliente (ver PENDENCIAS.md).
export const SITE = {
  nome: 'Clara Mota',
  nomeCompleto: 'Clara Mota Nutrição',
  // [preencher] número real do WhatsApp com DDI e DDD, só dígitos. Este é provisório.
  whatsapp: '5521900000000',
  crn: 'CRN-[preencher]',
  endereco: '[preencher endereço]',
  horario: '[preencher horário]',
}

export const wa = (texto) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`

export const MSG_PADRAO = 'Oi, Clara! Vi o seu site e quero marcar uma consulta.'
