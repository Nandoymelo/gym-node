import { expect,describe, it, beforeEach } from 'vitest'
import { InMemoryUsersRepository } from '@/repositories/in-memory/in-memory--users-repository'
import { hash } from 'bcryptjs'
import { GetUserProfileCase } from './get-user-profile'
import {  ResourceNotFoundError } from './errors/resource-not-found-error'

let usersRepository: InMemoryUsersRepository
let sut: GetUserProfileCase

describe('Get User Profile Use case', () => {
  beforeEach(() => {
     usersRepository = new InMemoryUsersRepository()
     sut = new GetUserProfileCase(usersRepository)
  })

  it('should be able to get user profile', async () => {
    

   const createUser =  await usersRepository.create({
      name: 'John Doe',
      email: 'johndoe@example.com',
      password_hash: await hash('123456', 6),
    })

    const {user} = await sut.execute({
      userId: createUser.id
    })

    expect(user.id).toEqual(expect.any(String))
    expect(user.name).toEqual('John Doe')
  })
  it('should be able to get user profile with wrong id', async () => {

    await expect(() =>  sut.execute({
      userId:'non-exxisting-id'
    })).rejects.toBeInstanceOf(ResourceNotFoundError)
    

  
  })
  
  
})