import styled from 'styled-components'
import { ButtonLink } from '../components/Button.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'

const Title = styled.h1`
  font-size: clamp(2rem, 4vw, 2.5rem);
  margin-bottom: 0.5rem;
`

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 2.5rem;
`

const Section = styled.section`
  margin-bottom: 2.5rem;

  h2 {
    font-size: 1.4rem;
    color: ${({ theme }) => theme.colors.primary};
  }

  p {
    max-width: 720px;
  }
`

const Values = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));

  li {
    padding: 1rem 1.25rem;
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-left: 4px solid ${({ theme }) => theme.colors.primary};
    border-radius: ${({ theme }) => theme.radii.sm};
  }

  strong {
    display: block;
    margin-bottom: 0.25rem;
  }
`

const Steps = styled.ol`
  padding-left: 1.25rem;
  max-width: 720px;

  li {
    margin-bottom: 0.5rem;
  }
`

const VALUES = [
  { name: 'Transparência', text: 'Comunicamos prazos, custos e decisões de forma aberta.' },
  { name: 'Excelência', text: 'Revisamos cada entrega antes de considerá-la concluída.' },
  { name: 'Respeito', text: 'Valorizamos clientes, equipe e parceiros em todas as relações.' },
]

const STEPS = [
  'Entendemos a necessidade e os objetivos do cliente.',
  'Planejamos a solução e alinhamos prazos e entregas.',
  'Desenvolvemos, testamos e publicamos com acompanhamento contínuo.',
]

function Sobre() {
  usePageTitle('Sobre')

  return (
    <>
      <Title>Sobre nós</Title>
      <Subtitle>Conheça nossa missão, nossos valores e a forma como trabalhamos.</Subtitle>

      <Section>
        <h2>Nossa missão</h2>
        <p>
          Oferecer soluções confiáveis e de fácil uso, que aproximem pessoas e negócios e
          tornem o trabalho do dia a dia mais simples.
        </p>
      </Section>

      <Section>
        <h2>Nossos valores</h2>
        <Values>
          {VALUES.map((value) => (
            <li key={value.name}>
              <strong>{value.name}</strong>
              {value.text}
            </li>
          ))}
        </Values>
      </Section>

      <Section>
        <h2>Como trabalhamos</h2>
        <Steps>
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </Steps>
      </Section>

      <ButtonLink to="/contato">Quero conversar com a equipe</ButtonLink>
    </>
  )
}

export default Sobre
