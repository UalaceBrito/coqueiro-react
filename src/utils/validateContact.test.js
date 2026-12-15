import { describe, expect, it } from 'vitest'
import { validateContact } from './validateContact.js'

const VALID = { name: 'Ana', email: 'ana@exemplo.com', message: 'Gostaria de saber mais.' }

describe('validateContact', () => {
  it('aceita valores válidos sem erros', () => {
    expect(validateContact(VALID)).toEqual({})
  })

  it('ignora espaços em branco ao redor do nome, e-mail e mensagem', () => {
    const errors = validateContact({
      name: '  A  ',
      email: '  ana@exemplo.com  ',
      message: '   0123456789   ',
    })

    expect(errors.name).toBeDefined()
    expect(errors.email).toBeUndefined()
    expect(errors.message).toBeUndefined()
  })

  it('exige pelo menos 2 caracteres no nome', () => {
    expect(validateContact({ ...VALID, name: 'A' }).name).toBeDefined()
    expect(validateContact({ ...VALID, name: 'Ab' }).name).toBeUndefined()
  })

  it('rejeita e-mails sem domínio ou com espaços no meio', () => {
    expect(validateContact({ ...VALID, email: 'ana@exemplo' }).email).toBeDefined()
    expect(validateContact({ ...VALID, email: 'ana @exemplo.com' }).email).toBeDefined()
    expect(validateContact({ ...VALID, email: '' }).email).toBeDefined()
  })

  it('exige pelo menos 10 caracteres na mensagem, sem contar espaços das pontas', () => {
    expect(validateContact({ ...VALID, message: '123456789' }).message).toBeDefined()
    expect(validateContact({ ...VALID, message: '1234567890' }).message).toBeUndefined()
  })

  it('retorna todos os erros de uma vez', () => {
    expect(Object.keys(validateContact({ name: '', email: '', message: '' })).sort()).toEqual([
      'email',
      'message',
      'name',
    ])
  })
})
