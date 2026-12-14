import styled from 'styled-components'

const Title = styled.h1`
  color: #1f7a5a;
`

const Form = styled.form`
  display: grid;
  gap: 0.75rem;
  max-width: 420px;
`

const Input = styled.input`
  padding: 0.6rem;
  border: 1px solid #b7d9ca;
  border-radius: 6px;
  font: inherit;
`

const Button = styled.button`
  padding: 0.6rem;
  border: none;
  border-radius: 6px;
  background: #1f7a5a;
  color: #ffffff;
  font: inherit;
  cursor: pointer;

  &:hover {
    background: #17604a;
  }
`

function Contato() {
  return (
    <div>
      <Title>Contato</Title>
      <Form onSubmit={(event) => event.preventDefault()}>
        <Input type="text" placeholder="Seu nome" aria-label="Nome" />
        <Input type="email" placeholder="Seu e-mail" aria-label="E-mail" />
        <Button type="submit">Enviar</Button>
      </Form>
    </div>
  )
}

export default Contato
