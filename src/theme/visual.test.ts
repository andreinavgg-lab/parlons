import { describe, expect, it } from 'vitest'
import { CATEGORIES, categoryStyle, GENDERS, trafficLight } from './visual'

describe('trafficLight', () => {
  it('is green from 85 %', () => {
    expect(trafficLight(85).light).toBe('green')
    expect(trafficLight(100).light).toBe('green')
  })

  it('is yellow from 60 % to 84 %', () => {
    expect(trafficLight(60).light).toBe('yellow')
    expect(trafficLight(84.9).light).toBe('yellow')
  })

  it('is red below 60 %', () => {
    expect(trafficLight(59.9).light).toBe('red')
    expect(trafficLight(0).light).toBe('red')
  })

  it('always pairs the color with an icon and a label', () => {
    for (const score of [0, 70, 90]) {
      const l = trafficLight(score)
      expect(l.icon).not.toBe('')
      expect(l.label_es).not.toBe('')
    }
  })
})

describe('categories', () => {
  it('uses the colors from the spec', () => {
    expect(CATEGORIES.verb.color).toBe('#E63946')
    expect(CATEGORIES.noun.color).toBe('#1D6FD8')
    expect(CATEGORIES.adj.color).toBe('#2A9D59')
    expect(CATEGORIES.adv.color).toBe('#F4A261')
    expect(CATEGORIES.pron.color).toBe('#8E44AD')
    expect(CATEGORIES.prep.color).toBe('#7F8C8D')
  })

  it('never relies on color alone', () => {
    for (const c of Object.values(CATEGORIES)) {
      expect(c.icon).not.toBe('')
      expect(c.label_es).not.toBe('')
    }
  })

  it('has a fallback style for "other"', () => {
    expect(categoryStyle('other').label_es).toBe('Otra')
  })

  it('marks gender with symbol and article', () => {
    expect(GENDERS.m).toMatchObject({ symbol: '♂', article: 'le' })
    expect(GENDERS.f).toMatchObject({ symbol: '♀', article: 'la' })
  })
})
