import { useState } from 'react'
import styled from 'styled-components'
import { Button } from '../components/Button.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const INITIAL_VALUES = { name: '', email: '', message: '' }

function validateContact(values) {
  const errors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Informe seu nome com pelo menos 2 caracteres.'
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Informe um e-mail válido.'
  }

  if (values.message.trim().length < 10) {
    errors.message = 'A mensagem deve ter pelo menos 10 caracteres.'
  }

  return errors
}

const Title = styled.h1`
  font-size: clamp(2rem, 4vw, 2.5rem);
  margin-bottom: 0.5rem;
`

const Subtitle = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 2rem;
`

const Card = styled.div`
  max-width: 560px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadows.card};
  padding: 2rem;
`

const Form = styled.form`
  display: grid;
  gap: 1.25rem;
`

const Field = styled.div`
  display: grid;
  gap: 0.4rem;
`

const Label = styled.label`
  font-weight: 600;
`

const inputStyles = ({ theme, $invalid }) => `
  width: 100%;
  padding: 0.7rem 0.8rem;
  font: inherit;
  color: ${theme.colors.text};
  background: ${theme.colors.surface};
  border: 1px solid ${$invalid ? theme.colors.danger : theme.colors.border};
  border-radius: ${theme.radii.sm};
`

const Input = styled.input`
  ${inputStyles}
`

const TextArea = styled.textarea`
  ${inputStyles}
  min-height: 140px;
  resize: vertical;
`

const ErrorText = styled.span`
  color: ${({ theme }) => theme.colors.danger};
  font-size: 0.9rem;
`

const Feedback = styled.p`
  margin: 0;
  padding: 0.85rem 1rem;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.primarySoft};
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600;
`

function Contato() {
  usePageTitle('Contato')

  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validateContact(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setSubmitted(false)
      return
    }

    // Sem backend neste projeto: a mensagem não é enviada a nenhum serviço.
    setSubmitted(true)
    setValues(INITIAL_VALUES)
  }

  return (
    <>
      <Title>Fale conosco</Title>
      <Subtitle>Envie sua dúvida ou sugestão e nossa equipe entrará em contato.</Subtitle>

      <Card>
        <Form onSubmit={handleSubmit} noValidate>
          {submitted && (
            <Feedback role="status">Mensagem registrada com sucesso. Obrigado pelo contato!</Feedback>
          )}

          <Field>
            <Label htmlFor="name">Nome</Label>
            <Input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={handleChange}
              $invalid={Boolean(errors.name)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && <ErrorText id="name-error">{errors.name}</ErrorText>}
          </Field>

          <Field>
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              $invalid={Boolean(errors.email)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && <ErrorText id="email-error">{errors.email}</ErrorText>}
          </Field>

          <Field>
            <Label htmlFor="message">Mensagem</Label>
            <TextArea
              id="message"
              name="message"
              value={values.message}
              onChange={handleChange}
              $invalid={Boolean(errors.message)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
            />
            {errors.message && <ErrorText id="message-error">{errors.message}</ErrorText>}
          </Field>

          <Button type="submit">Enviar mensagem</Button>
        </Form>
      </Card>
    </>
  )
}

export default Contato
