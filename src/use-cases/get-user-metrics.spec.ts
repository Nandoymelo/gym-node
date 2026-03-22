import { expect,describe, it, beforeEach, vi, afterEach } from 'vitest'
import { InMemoryCheckInsRepository } from '@/repositories/in-memory/in-memory-check-ins-repository'
import { CheckInUseCase } from './check-in'
import { InMemoryGymsRepository } from '@/repositories/in-memory/in-memory-gyms-repository'
import { Decimal } from '@prisma/client/runtime/library'
import { error } from 'console'
import { MaxDistanceOfCheckInsError } from './errors/max-number-of-check-ins-error'
import { MaxDistanceError } from './errors/max-distance-error'
import { FetchUserCheckInsHistoryUseCase } from './fetch-user-check-ins-history'
import  { GetUserMetricsUseCase } from './get-user-metrics'


let checkInsRepository: InMemoryCheckInsRepository
let sut: GetUserMetricsUseCase

describe('Get user metrics  Use case', () => {
  beforeEach( async () => {
      checkInsRepository = new InMemoryCheckInsRepository()
      sut = new GetUserMetricsUseCase(checkInsRepository)

  })

  it('should be able to get check-in count from metrics', async () => {
    await checkInsRepository.create({
      gym_id: 'gym-01',
      user_id: 'user-01'
    })
     await checkInsRepository.create({
      gym_id: 'gym-02',
      user_id: 'user-01'
    })

    const {checkInsCount} = await sut.execute({
      userId: 'user-01',
      
    })

    expect(checkInsCount).toEqual(2)
    
  })
  
  
})