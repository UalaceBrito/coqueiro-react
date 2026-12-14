import styled from 'styled-components'

const Card = styled.section`
  background: #f3faf7;
  border: 1px solid #cfe9dd;
  border-radius: 12px;
  padding: 2rem;
`

const Title = styled.h1`
  color: #1f7a5a;
  margin-top: 0;
`

function Home() {
  return (
    <Card>
      <Title>Bem-vindo ao Coqueiro 360</Title>
      <p>
        Este é o projeto inicial em React, com navegação via React Router e
        estilização com Styled Components.
      </p>
    </Card>
  )
}

export default Home
