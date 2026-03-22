import type { Prisma,CheckIn } from "@prisma/client";

export interface CheckInsRepository {
  create(data: Prisma.CheckInUncheckedCreateInput) : Promise<CheckIn>
  findManyByUserId(userId: string, page: number): Promise<CheckIn[]>
  countByUserID(userId: string) : Promise<number>
  findByUserIdOnDate(userId: String, date: Date): Promise<CheckIn | null>
}