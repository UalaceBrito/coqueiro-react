import { Component } from 'react'
import { Button } from './Button.jsx'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Erro não tratado na interface:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main style={{ padding: '3rem 1.5rem', textAlign: 'center' }}>
          <h1>Algo deu errado</h1>
          <p>Não foi possível carregar esta página. Tente recarregar.</p>
          <Button type="button" onClick={() => window.location.reload()}>
            Recarregar página
          </Button>
        </main>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
