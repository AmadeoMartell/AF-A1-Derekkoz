import { describe, expect, it } from 'vitest'
import testset from './data/testset.json'
import { answer } from './retrieval'

describe('mock retrieval', () => {
  it('answers from the matching article with a citation', () => {
    const result = answer(testset, 'Сумен жабдықтау шартын бұзу үшін су ұйымына қанша уақыт бұрын хабарлау керек?')
    expect(result.refused).toBe(false)
    expect(result.text).toMatch(/\[1\]$/)
    expect(result.citations[0].sourceTitle).toContain('111-бап')
  })

  it('refuses when the sources do not cover the question', () => {
    const result = answer(testset, 'Алматыда метро билеті қанша тұрады?')
    expect(result.refused).toBe(true)
    expect(result.citations).toEqual([])
  })
})
