import { expect,describe, it, beforeEach, vi, afterEach } from 'vitest'
import  { InMemoryGymsRepository } from '@/repositories/in-memory/in-memory-gyms-repository'
import { FetchNearbyGymsUseCase } from './fetch-nearby-gyms'





let gymsRepository: InMemoryGymsRepository
let sut: FetchNearbyGymsUseCase

describe('Fetch Nearby Gyms Use case', () => {
  beforeEach( async () => {
      gymsRepository = new InMemoryGymsRepository()
      sut = new FetchNearbyGymsUseCase(gymsRepository)

  })


  it('should be able to to search for gyms', async () => {
    await gymsRepository.create({
      title: 'Near Gym',
      latitude: -3.0869176,
      longitude: -60.0034519,
      phone: null,
      description: null
    })
     await gymsRepository.create({
      title: 'Far Gym',
      latitude: -3.061497,
      longitude: -60.069901,
      phone: null,
      description: null
    })

    const {gyms} = await sut.execute({
      userLatitude: -3.0869176,
      userLongitude: -60.0034519,


    })
  
  expect(gyms).toHaveLength(1)
  expect(gyms).toEqual([
      expect.objectContaining({ title: 'Near Gym'})])
  })
})