import { Injectable, ForbiddenException } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CurrentUserData } from '../auth/decorators/current-user.decorator';
import { Score } from './entities/score.entity';
import { CreateScoreDto, LeaderboardResponseDto } from './dto/create.dto';

@Injectable()
export class ScoresService {
  constructor(private readonly prisma: PrismaService) {}

  async createScore(
    createScoreDto: CreateScoreDto,
    currentUser: CurrentUserData,
  ): Promise<Score> {
    if (currentUser.role !== Role.ADMIN) {
      if (createScoreDto.playerName !== currentUser.username) {
        throw new ForbiddenException(
          'You can only submit scores for yourself. Admins can submit scores for any user.',
        );
      }
    }

    const newScore = await this.prisma.score.create({
      data: {
        playerName: createScoreDto.playerName,
        score: createScoreDto.score,
        userId: currentUser.userId,
      },
    });

    return newScore;
  }

  async getLeaderboard(): Promise<LeaderboardResponseDto[]> {
    const topScores = await this.prisma.score.findMany({
      select: {
        playerName: true,
        score: true,
      },
      orderBy: {
        score: 'desc',
      },
      take: 10,
    });

    return topScores;
  }
}