import styled from 'styled-components'
import { ButtonLink } from '../components/Button.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'

const Wrapper = styled.div`
  text-align: center;
  padding: 3rem 0;
`

const Code = styled.p`
  font-size: 4rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.primary};
  margin: 0;
`

function NotFound() {
  usePageTitle('Página não encontrada')

  return (
    <Wrapper>
      <Code>404</Code>
      <h1>Página não encontrada</h1>
      <p>O endereço que você acessou não existe ou foi movido.</p>
      <ButtonLink to="/">Voltar para o início</ButtonLink>
    </Wrapper>
  )
}

export default NotFound
