import raw from '../public/dados/colegio.json'

const abs = (p: string) => p.replace(/^\/+/, '') // relativo: funciona na raiz ou em subpasta

export type Inscricao = { rotulo: string; url: string }
export type Etapa = { nome: string; curto: string; descricao: string; imagem: string; atlasUrl: string; unidade?: string }
export type Unidade = (typeof raw.unidades)[number]
export type Programa = { nome: string; descricao: string; imagem: string }

const acoes = raw.ingresso.campanha_2027.acoes
const inscricoes: Inscricao[] = acoes.filter((a) => !/edital/i.test(a.rotulo))
const url = (rotulo: string) => inscricoes.find((i) => i.rotulo === rotulo)!.url

// Ordem das etapas = ordem dos formulários. Pré-ITA/IME usa o formulário "Turma Militar".
const atlasPorEtapa = ['Educação Infantil', 'Fundamental | Anos Iniciais', 'Fundamental | Anos Finais', 'Ensino Médio', 'Turma Militar']
const curtos = ['Infantil', 'Anos Iniciais', 'Anos Finais', 'Ensino Médio', 'Pré-ITA/IME']

const etapas: Etapa[] = raw.segmentos.map((s, i) => ({
  nome: s.nome,
  curto: curtos[i],
  descricao: s.descricao,
  imagem: abs(s.imagem),
  atlasUrl: url(atlasPorEtapa[i]),
  ...(i === 4 ? { unidade: 'Boa Viagem' } : {}),
}))

export const content = {
  instituicao: raw.instituicao,
  contato: { ...raw.contato, telefoneLink: 'tel:+558121199777' },
  redes: raw.redes,
  portalAtlas: raw.portal_atlas,
  logo: abs(raw.identidade.logotipo),
  inscricoes,
  edital: abs(raw.ingresso.campanha_2027.edital_local),
  etapas,
  unidades: raw.unidades.map((u) => ({ ...u, imagem: abs(u.imagem) })),
  programas: raw.programas.map((p) => ({ nome: p.nome, descricao: p.descricao, imagem: abs(p.imagem) })) as Programa[],
}
