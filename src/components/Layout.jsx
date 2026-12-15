import { Suspense, useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import styled from 'styled-components'

const CURRENT_YEAR = new Date().getFullYear()

const NAV_LINKS = [
  { to: '/', label: 'Início', end: true },
  { to: '/sobre', label: 'Sobre' },
  { to: '/servicos', label: 'Serviços' },
  { to: '/contato', label: 'Contato' },
]

const SkipLink = styled.a`
  position: absolute;
  left: -9999px;
  top: 0;
  padding: 0.5rem 1rem;
  background: ${({ theme }) => theme.colors.surface};
  z-index: 100;

  &:focus {
    left: 1rem;
    top: 1rem;
  }
`

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(10, 10, 10, 0.72);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
`

const Bar = styled.nav`
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  position: relative;
`

const Brand = styled(NavLink)`
  color: inherit;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  text-decoration: none;

  &::before {
    content: '';
    display: inline-block;
    width: 0.55rem;
    height: 0.55rem;
    margin-right: 0.5rem;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.primary};
    vertical-align: middle;
  }
`

const MenuButton = styled.button`
  display: none;
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 999px;
  color: inherit;
  padding: 0.4rem 0.9rem;
  font: inherit;
  cursor: pointer;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: inline-block;
  }
`

const Links = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  gap: 0.25rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: ${({ $open }) => ($open ? 'flex' : 'none')};
    position: absolute;
    top: calc(100% + 0.5rem);
    right: 1.5rem;
    left: 1.5rem;
    flex-direction: column;
    background: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
    padding: 0.5rem;
    border-radius: ${({ theme }) => theme.radii.md};
    box-shadow: ${({ theme }) => theme.shadows.card};
  }
`

const LinkItem = styled(NavLink)`
  display: block;
  color: ${({ theme }) => theme.colors.textMuted};
  text-decoration: none;
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }

  &.active {
    background: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.primary};
  }
`

const Main = styled.main`
  max-width: ${({ theme }) => theme.maxWidth};
  min-height: calc(100vh - 220px);
  margin: 0 auto;
  padding: 3rem 1.5rem;
`

const Footer = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.9rem;
`

const FooterInner = styled.div`
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  padding: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
`

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <SkipLink href="#conteudo">Pular para o conteúdo</SkipLink>
      <Header>
        <Bar
          aria-label="Navegação principal"
          onKeyDown={(event) => {
            if (event.key === 'Escape' && menuOpen) {
              setMenuOpen(false)
              event.currentTarget.querySelector('button')?.focus()
            }
          }}
        >
          <Brand to="/" onClick={() => setMenuOpen(false)}>Developer Web</Brand>
          <MenuButton
            type="button"
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? 'Fechar menu' : 'Menu'}
          </MenuButton>
          <Links id="menu-principal" $open={menuOpen}>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <LinkItem to={link.to} end={link.end} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </LinkItem>
              </li>
            ))}
          </Links>
        </Bar>
      </Header>

      <Main id="conteudo" tabIndex={-1}>
        <Suspense fallback={<p role="status">Carregando...</p>}>
          <Outlet />
        </Suspense>
      </Main>

      <Footer>
        <FooterInner>
          <span>© {CURRENT_YEAR} Developer Web.</span>
          <span>Design e desenvolvimento para a web.</span>
        </FooterInner>
      </Footer>
    </>
  )
}

export default Layout
