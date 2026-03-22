import type { CheckInsRepository } from "@/repositories/check-ins-repositorys";

import type { CheckIn } from "@prisma/client";


interface GetUserMetricsUseCaseRequest{
  userId: string

}

interface GetUserMetricsUseCaseResponse {
  checkInsCount: number
}

export class GetUserMetricsUseCase {
  constructor(
    private checkInsRepository: CheckInsRepository,
  ) {}

  async execute({userId}:GetUserMetricsUseCaseRequest): Promise<GetUserMetricsUseCaseResponse> {
    const checkInsCount = await this.checkInsRepository.countByUserID(userId)

    

    return {checkInsCount}
  }
}