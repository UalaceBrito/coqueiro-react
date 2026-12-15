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
    margin-bottom: 1rem;
  }
`

const Cards = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
`

const Card = styled.li`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.5rem;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadows.card};

  h3 {
    font-size: 1.1rem;
  }

  p {
    color: ${({ theme }) => theme.colors.textMuted};
  }
`

const Tag = styled.span`
  align-self: flex-start;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.primarySoft};
  color: ${({ theme }) => theme.colors.primary};
  font-size: 0.8rem;
  font-weight: 600;
`

const Faq = styled.div`
  max-width: 720px;
  display: grid;
  gap: 0.5rem;
`

const Question = styled.details`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.sm};
  padding: 0.9rem 1.2rem;

  summary {
    cursor: pointer;
    font-weight: 600;
  }

  p {
    margin-top: 0.6rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`

const SERVICES = [
  {
    name: 'Desenvolvimento web',
    text: 'Sites institucionais e aplicações web sob medida, com foco em desempenho e acessibilidade.',
    tag: 'Web',
  },
  {
    name: 'Sistemas sob medida',
    text: 'Painéis, controles internos e fluxos de trabalho adaptados à rotina da sua equipe.',
    tag: 'Software',
  },
  {
    name: 'Manutenção e suporte',
    text: 'Acompanhamento contínuo, correções e evoluções para que sua solução continue estável.',
    tag: 'Suporte',
  },
]

const FAQ = [
  {
    question: 'Quanto tempo leva um projeto?',
    answer:
      'Depende do escopo. Após o entendimento da necessidade, apresentamos um cronograma com prazos e marcos de entrega.',
  },
  {
    question: 'Vocês acompanham o projeto após a entrega?',
    answer:
      'Sim. Oferecemos planos de manutenção com correções, atualizações e suporte técnico.',
  },
  {
    question: 'Como funciona o orçamento?',
    answer:
      'Enviamos uma proposta detalhada com escopo, prazos e valores, sem custos ocultos. Entre em contato para uma análise inicial.',
  },
]

function Servicos() {
  usePageTitle('Serviços')

  return (
    <>
      <Title>Nossos serviços</Title>
      <Subtitle>Soluções digitais planejadas para o tamanho e a fase do seu negócio.</Subtitle>

      <Section aria-labelledby="servicos-lista">
        <h2 id="servicos-lista">O que fazemos</h2>
        <Cards>
          {SERVICES.map((service) => (
            <Card key={service.name}>
              <Tag>{service.tag}</Tag>
              <h3>{service.name}</h3>
              <p>{service.text}</p>
            </Card>
          ))}
        </Cards>
      </Section>

      <Section aria-labelledby="servicos-faq">
        <h2 id="servicos-faq">Perguntas frequentes</h2>
        <Faq>
          {FAQ.map((item) => (
            <Question key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </Question>
          ))}
        </Faq>
      </Section>

      <ButtonLink to="/contato">Solicitar orçamento</ButtonLink>
    </>
  )
}

export default Servicos
