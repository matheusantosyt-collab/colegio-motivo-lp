import { content } from './content'

describe('content', () => {
  it('lista as 5 inscrições do Atlas na ordem da campanha', () => {
    expect(content.inscricoes.map((i) => i.rotulo)).toEqual([
      'Educação Infantil',
      'Fundamental | Anos Iniciais',
      'Fundamental | Anos Finais',
      'Ensino Médio',
      'Turma Militar',
    ])
    for (const i of content.inscricoes) expect(i.url.startsWith('https://atlasedu.com.br/')).toBe(true)
  })

  it('aponta o edital para o PDF local', () => {
    expect(content.edital).toMatch(/^assets\/campanha-2027\/.+\.pdf$/)
  })

  it('tem 5 etapas e 4 unidades', () => {
    expect(content.etapas).toHaveLength(5)
    expect(content.unidades).toHaveLength(4)
  })

  it('liga cada etapa ao formulário correto; Pré-ITA vai para Turma Militar em Boa Viagem', () => {
    const preIta = content.etapas[4]
    expect(preIta.unidade).toBe('Boa Viagem')
    expect(preIta.atlasUrl).toBe(content.inscricoes[4].url)
    expect(content.etapas[0].atlasUrl).toBe(content.inscricoes[0].url)
    expect(content.etapas[3].atlasUrl).toBe(content.inscricoes[3].url)
  })

  it('usa caminhos relativos para imagens (funciona em subpasta)', () => {
    for (const e of content.etapas) expect(e.imagem.startsWith('assets/')).toBe(true)
    for (const u of content.unidades) expect(u.imagem.startsWith('assets/')).toBe(true)
  })
})
