import { expect,describe, it, beforeEach, vi, afterEach } from 'vitest'
import  { InMemoryGymsRepository } from '@/repositories/in-memory/in-memory-gyms-repository'
import  { SearchGymsUseCase } from './search-gyms'



let gymsRepository: InMemoryGymsRepository
let sut: SearchGymsUseCase

describe('Fetch user check-in history Use case', () => {
  beforeEach( async () => {
      gymsRepository = new InMemoryGymsRepository()
      sut = new SearchGymsUseCase(gymsRepository)

  })

  it('should be able to to search for gyms', async () => {
    await gymsRepository.create({
      title: 'JavaScript Gym',
      latitude: -3.0869176,
      longitude: -60.0034519,
      phone: null,
      description: null
    })
     await gymsRepository.create({
      title: 'TypeScript Gym',
      latitude: -3.0869176,
      longitude: -60.0034519,
      phone: null,
      description: null
    })

    const {gyms} = await sut.execute({
      query: 'JavaScript',
      page: 1
    })

    expect(gyms).toHaveLength(1)
    expect(gyms).toEqual([
      expect.objectContaining({ title: 'JavaScript Gym'}),
      
    ])
  })
  it.skip('should be able to fetch paginated gym search', async () => {
    for (let i = 1; i <= 22; i ++) {
      await gymsRepository.create({
      title: `JavaScript Gym ${i}`,
      latitude: -3.0869176,
      longitude: -60.0034519,
      phone: null,
      description: null
    })
    }
    

    const {gyms} = await sut.execute({
      query: 'JavaScript Gym',
      page: 2,
    })

    expect(gyms).toHaveLength(2)
    expect(gyms).toEqual([
      expect.objectContaining({ title: 'JavaScript Gym 21'}),
      expect.objectContaining({ title: 'JavaScript Gym 22'})
    ])
  })
  
  
})