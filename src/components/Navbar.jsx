import { NavLink } from 'react-router-dom'
import styled from 'styled-components'

const Header = styled.header`
  background: #1f7a5a;
  color: #ffffff;
`

const Nav = styled.nav`
  max-width: 960px;
  margin: 0 auto;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`

const Brand = styled.span`
  font-weight: 700;
  font-size: 1.25rem;
`

const Links = styled.div`
  display: flex;
  gap: 1rem;
`

const StyledLink = styled(NavLink)`
  color: #ffffff;
  text-decoration: none;
  padding: 0.35rem 0.6rem;
  border-radius: 6px;
  opacity: 0.85;

  &:hover {
    opacity: 1;
  }

  &.active {
    background: rgba(255, 255, 255, 0.2);
    opacity: 1;
  }
`

function Navbar() {
  return (
    <Header>
      <Nav>
        <Brand>Coqueiro 360</Brand>
        <Links>
          <StyledLink to="/" end>Início</StyledLink>
          <StyledLink to="/sobre">Sobre</StyledLink>
          <StyledLink to="/contato">Contato</StyledLink>
        </Links>
      </Nav>
    </Header>
  )
}

export default Navbar
