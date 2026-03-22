import { expect,describe, it, beforeEach } from 'vitest'
import { RegisterUseCase } from './register'
import { InMemoryGymsRepository } from '@/repositories/in-memory/in-memory-gyms-repository'
import { CreateGymUseCase } from './create-gym'

let  gymsRepository: InMemoryGymsRepository
let sut: CreateGymUseCase

describe('Create Gym Use case', () => {
  beforeEach(() => {
       gymsRepository = new InMemoryGymsRepository()
       sut = new CreateGymUseCase(gymsRepository)
  })

  it('should be able to register', async () => {
    const {gym} = await sut.execute({
      title: 'JavaScript Gym',
      latitude: -3.0869176,
      longitude: -60.0034519,
      phone: null,
      description: null
    })

    

    expect(gym.id).toEqual(expect.any(String))
  })
  
})