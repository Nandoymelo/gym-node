import { expect,describe, it, beforeEach, vi, afterEach } from 'vitest'
import { InMemoryCheckInsRepository } from '@/repositories/in-memory/in-memory-check-ins-repository'
import { CheckInUseCase } from './check-in'
import { InMemoryGymsRepository } from '@/repositories/in-memory/in-memory-gyms-repository'
import { Decimal } from '@prisma/client/runtime/library'
import { error } from 'console'
import { MaxDistanceOfCheckInsError } from './errors/max-number-of-check-ins-error'
import { MaxDistanceError } from './errors/max-distance-error'


let  checkInsRepository: InMemoryCheckInsRepository
let gymsRepository: InMemoryGymsRepository
let sut: CheckInUseCase

describe('Check-in Use case', () => {
  beforeEach( async () => {
      checkInsRepository = new InMemoryCheckInsRepository()
      gymsRepository = new InMemoryGymsRepository()
      sut = new CheckInUseCase(checkInsRepository,gymsRepository)

      await gymsRepository.create({
        id: 'gym-01',
        title: 'JavaScript Gym',
        description: '',
        phone: '',
        latitude: 0,
        longitude: 0,
    })

    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('should be able to check in', async () => {
    
    const {checkIn} = await sut.execute({
      gymId: 'gym-01',
      userId: 'user-01',
      userLatitude: 0,
      userLongitude: 0
    })

    expect(checkIn.id).toEqual(expect.any(String))
  })
  it('should not be able to check in twice in the same day', async () => {
    vi.setSystemTime( new Date(2024, 0, 20, 8, 0, 0))

    await sut.execute({
      gymId: 'gym-01',
      userId: 'user-01',
      userLatitude: 0,
      userLongitude: 0
    })

    await expect(
    sut.execute({
      gymId: 'gym-01',
      userId: 'user-01',
      userLatitude: 0,
      userLongitude: 0
    })
    ).rejects.toBeInstanceOf(MaxDistanceOfCheckInsError)

  })
  it('should not be able to check in twice but imn different days', async () => {
    vi.setSystemTime( new Date(2024, 0, 20, 8, 0, 0))

    await sut.execute({
      gymId: 'gym-01',
      userId: 'user-01',
      userLatitude: 0,
      userLongitude: 0
    })

    vi.setSystemTime( new Date(2024, 0, 21, 8, 0, 0))

    const { checkIn } = await 
    sut.execute({
      gymId: 'gym-01',
      userId: 'user-01',
      userLatitude: 0,
      userLongitude: 0
    })
    
    
    expect(checkIn.id).toEqual(expect.any(String))
  })
   it('should be not be able check in on distanc gym ', async () => {
    gymsRepository.items.push({
      id: 'gym-02',
      title: 'JavaScript Gym',
      description: '',
      phone: '',
      latitude: new Decimal(-3.0923513),
      longitude: new Decimal(-60.0028472)
    })


    await expect(() => sut.execute({
      gymId: 'gym-01',
      userId: 'user-01',
      userLatitude: -3.0976994,
      userLongitude: -59.999194
    })).rejects.toBeInstanceOf(MaxDistanceError)
  })
  
})