import styled, { css, keyframes } from 'styled-components'
import { ButtonLink, SecondaryButtonLink } from '../components/Button.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'

const rise = keyframes`
  from {
    opacity: 0;
    transform: translateY(40%);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(48px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

const marquee = keyframes`
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
`

const scrollReveal = css`
  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
      animation: ${fadeUp} linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 30%;
    }
  }
`

const Hero = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
  align-items: center;
  gap: clamp(2rem, 5vw, 5rem);
  padding: clamp(3rem, 8vw, 6rem) 0 clamp(2.5rem, 6vw, 4rem);

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`

const HeroArt = styled.div`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  background:
    radial-gradient(circle at 50% 50%, rgba(198, 255, 61, 0.16), transparent 55%),
    repeating-linear-gradient(90deg, transparent 0 59px, rgba(255,255,255,.04) 60px),
    repeating-linear-gradient(0deg, transparent 0 59px, rgba(255,255,255,.04) 60px),
    ${({ theme }) => theme.colors.surface};

  &::before, &::after {
    content: '';
    position: absolute;
    width: 65%;
    aspect-ratio: 1;
    border: 1px solid ${({ theme }) => theme.colors.primary};
    border-radius: 50%;
  }

  &::after {
    width: 45%;
    opacity: 0.5;
  }

  span {
    position: relative;
    z-index: 1;
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: clamp(4rem, 11vw, 8rem);
    font-weight: 700;
    letter-spacing: -0.1em;
    color: ${({ theme }) => theme.colors.primary};
  }
`

const Eyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  padding: 0.35rem 0.9rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 999px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.85rem;

  &::before {
    content: '';
    width: 0.45rem;
    height: 0.45rem;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.primary};
  }
`

const Title = styled.h1`
  max-width: 14ch;
  font-size: clamp(2.8rem, 6.5vw, 6rem);
  font-weight: 700;
  line-height: 0.98;
  margin-bottom: 1.75rem;
`

const Word = styled.span`
  display: inline-block;
  margin-right: 0.22em;
  animation: ${rise} 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both;
  animation-delay: calc(var(--i) * 80ms);

  &.accent {
    color: ${({ theme }) => theme.colors.primary};
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

const Lead = styled.p`
  max-width: 560px;
  margin-bottom: 2.25rem;
  font-size: clamp(1.05rem, 1.6vw, 1.25rem);
  color: ${({ theme }) => theme.colors.textMuted};
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`

const Marquee = styled.div`
  overflow: hidden;
  margin: 2rem 0 5rem;
  padding: 1.1rem 0;
  border-block: 1px solid ${({ theme }) => theme.colors.border};
  white-space: nowrap;
`

const Track = styled.div`
  display: inline-flex;
  animation: ${marquee} 30s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

const MarqueeItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 2.5rem;
  padding-right: 2.5rem;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.1rem, 2.4vw, 1.6rem);
  color: ${({ theme }) => theme.colors.textMuted};

  &::after {
    content: '✺';
    color: ${({ theme }) => theme.colors.primary};
  }
`

const Section = styled.section`
  margin-bottom: clamp(4rem, 10vw, 7rem);
  ${scrollReveal}
`

const SectionHeader = styled.header`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: end;
  gap: 1rem;
  margin-bottom: 2.5rem;

  h2 {
    font-size: clamp(2rem, 4.5vw, 3.25rem);
    max-width: 16ch;
    margin: 0;
  }

  p {
    max-width: 380px;
    margin: 0;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`

const Pillars = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1px;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  background: ${({ theme }) => theme.colors.border};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
`

const Pillar = styled.li`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-height: 240px;
  padding: 2rem;
  background: ${({ theme }) => theme.colors.background};
  transition: background 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.surface};
  }

  h3 {
    font-size: 1.5rem;
    margin: 0;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`

const Index = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.primary};
`

const Steps = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`

const Step = styled.li`
  display: grid;
  grid-template-columns: minmax(64px, 120px) 1fr;
  gap: 1rem 2rem;
  padding: 1.75rem 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  h3 {
    font-size: clamp(1.4rem, 3vw, 2rem);
    margin: 0;
  }

  p {
    margin: 0;
    max-width: 620px;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
`

const StepNumber = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  line-height: 1;
  color: ${({ theme }) => theme.colors.primary};
`

const CallToAction = styled.section`
  ${scrollReveal}
  padding: clamp(2.5rem, 6vw, 4.5rem);
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onPrimary};

  h2 {
    font-size: clamp(2.2rem, 5vw, 4rem);
    max-width: 16ch;
    margin-bottom: 1rem;
  }

  p {
    max-width: 520px;
    margin-bottom: 2rem;
    font-size: 1.1rem;
  }

  a {
    background: ${({ theme }) => theme.colors.onPrimary};
    border-color: ${({ theme }) => theme.colors.onPrimary};
    color: ${({ theme }) => theme.colors.text};
  }

  a:hover {
    background: ${({ theme }) => theme.colors.surface};
    border-color: ${({ theme }) => theme.colors.surface};
  }

  a:focus-visible {
    outline-color: ${({ theme }) => theme.colors.onPrimary};
  }
`

const HEADLINE = 'Sites que se destacam pelo detalhe.'.split(' ')

const MARQUEE_ITEMS = [
  'Design de interface',
  'Desenvolvimento React',
  'Performance',
  'Acessibilidade',
  'SEO técnico',
  'Motion design',
]

const PILLARS = [
  {
    title: 'Design com intenção',
    text: 'Tipografia, espaçamento e movimento existem para guiar o olhar e contar a história da marca.',
  },
  {
    title: 'Performance como requisito',
    text: 'Páginas leves, código dividido por rota e imagens otimizadas. Velocidade faz parte do produto.',
  },
  {
    title: 'Acessível por padrão',
    text: 'Contraste, navegação por teclado e leitores de tela são tratados desde o primeiro rascunho.',
  },
  {
    title: 'Código que dura',
    text: 'Componentes organizados, testes automatizados e lint a cada alteração, para evoluir sem medo.',
  },
]

const STEPS = [
  {
    title: 'Descoberta',
    text: 'Entendemos o negócio, o público e os objetivos antes de desenhar qualquer tela.',
  },
  {
    title: 'Estratégia',
    text: 'Definimos escopo, arquitetura de informação, prazos e as métricas que vamos acompanhar.',
  },
  {
    title: 'Design',
    text: 'Criamos a identidade visual e os protótipos, validados com o cliente em cada etapa.',
  },
  {
    title: 'Desenvolvimento',
    text: 'Construímos o site com componentes reutilizáveis, testes e revisão de código contínua.',
  },
  {
    title: 'Lançamento',
    text: 'Publicamos com monitoramento de desempenho e seguimos evoluindo a partir de dados reais.',
  },
]

function Home() {
  usePageTitle('Início')

  return (
    <>
      <Hero>
        <div>
          <Eyebrow>Estúdio de desenvolvimento web</Eyebrow>
          <Title>
            {HEADLINE.map((word, index) => (
              <Word
                key={word}
                style={{ '--i': index }}
                className={index === HEADLINE.length - 1 ? 'accent' : undefined}
              >
                {word}
              </Word>
            ))}
          </Title>
          <Lead>
            Projetamos e desenvolvemos experiências web rápidas, acessíveis e memoráveis para marcas
            que querem ser lembradas.
          </Lead>
          <Actions>
            <ButtonLink to="/contato">Ver contato</ButtonLink>
            <SecondaryButtonLink to="/servicos">Nossos serviços</SecondaryButtonLink>
          </Actions>
        </div>
        <HeroArt aria-hidden="true">
          <span>dw.</span>
        </HeroArt>
      </Hero>

      <Marquee aria-hidden="true">
        <Track>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <MarqueeItem key={`${item}-${index}`}>{item}</MarqueeItem>
          ))}
        </Track>
      </Marquee>

      <Section aria-labelledby="principios">
        <SectionHeader>
          <h2 id="principios">O que nos torna diferentes</h2>
          <p>Quatro princípios guiam cada projeto, do primeiro esboço até a publicação.</p>
        </SectionHeader>
        <Pillars>
          {PILLARS.map((pillar, index) => (
            <Pillar key={pillar.title}>
              <Index>0{index + 1}</Index>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </Pillar>
          ))}
        </Pillars>
      </Section>

      <Section aria-labelledby="processo">
        <SectionHeader>
          <h2 id="processo">Como trabalhamos</h2>
          <p>Um processo transparente, com entregas visíveis e aprovação em cada etapa.</p>
        </SectionHeader>
        <Steps>
          {STEPS.map((step, index) => (
            <Step key={step.title}>
              <StepNumber>0{index + 1}</StepNumber>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </Step>
          ))}
        </Steps>
      </Section>

      <CallToAction aria-labelledby="contato-cta">
        <h2 id="contato-cta">Tem um projeto em mente?</h2>
        <p>
          Organize suas ideias e conheça a demonstração do nosso formulário de contato.
        </p>
        <ButtonLink to="/contato">Conhecer o formulário</ButtonLink>
      </CallToAction>
    </>
  )
}

export default Home
