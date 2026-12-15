import styled from 'styled-components'
import { ButtonLink, SecondaryButtonLink } from '../components/Button.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'

const Hero = styled.section`
  text-align: center;
  padding: 3rem 0 4rem;
`

const Eyebrow = styled.span`
  display: inline-block;
  margin-bottom: 1rem;
  padding: 0.3rem 0.9rem;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.primarySoft};
  color: ${({ theme }) => theme.colors.primary};
  font-size: 0.85rem;
  font-weight: 600;
`

const Title = styled.h1`
  font-size: clamp(2rem, 5vw, 3.25rem);
  margin-bottom: 1rem;
`

const Lead = styled.p`
  max-width: 640px;
  margin: 0 auto 2rem;
  font-size: 1.15rem;
  color: ${({ theme }) => theme.colors.textMuted};
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
`

const Grid = styled.div`
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
`

const Card = styled.article`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadows.card};
  padding: 1.75rem;

  h2 {
    font-size: 1.2rem;
    color: ${({ theme }) => theme.colors.primary};
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`

const FEATURES = [
  {
    title: 'Simplicidade',
    description: 'Interfaces claras e objetivas, pensadas para que qualquer pessoa encontre o que precisa.',
  },
  {
    title: 'Desempenho',
    description: 'Carregamento rápido das páginas, com código dividido por rota para economizar dados.',
  },
  {
    title: 'Confiabilidade',
    description: 'Código organizado, validado com lint e build a cada alteração publicada.',
  },
]

function Home() {
  usePageTitle('Início')

  return (
    <>
      <Hero>
        <Eyebrow>Bem-vindo</Eyebrow>
        <Title>Soluções claras para o seu dia a dia</Title>
        <Lead>
          O Coqueiro 360 reúne produtos e serviços pensados para resolver problemas reais, com
          simplicidade e qualidade em cada detalhe.
        </Lead>
        <Actions>
          <ButtonLink to="/contato">Fale conosco</ButtonLink>
          <SecondaryButtonLink to="/sobre">Conheça a empresa</SecondaryButtonLink>
        </Actions>
      </Hero>

      <Grid>
        {FEATURES.map((feature) => (
          <Card key={feature.title}>
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </Card>
        ))}
      </Grid>
    </>
  )
}

export default Home
