const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(values) {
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
