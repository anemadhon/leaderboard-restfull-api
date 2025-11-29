import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  HttpCode, 
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { ScoresService } from './scores.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Public } from '../auth/decorators/public.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { CurrentUserData } from '../auth/decorators/current-user.decorator';
import { CreateScoreDto } from './dto/create.dto';

@Controller()
@UseGuards(JwtAuthGuard)
export class ScoresController {
  constructor(private readonly scoresService: ScoresService) {}

  @Post('scores')
  @HttpCode(HttpStatus.CREATED)
  @Throttle({ default: { limit: 10, ttl: 60000 } }) // 10 requests per 60 seconds (1 minute)
  async createScore(
    @Body() createScoreDto: CreateScoreDto,
    @CurrentUser() currentUser: CurrentUserData,
  ) {
    return await this.scoresService.createScore(createScoreDto, currentUser);
  }

  @Public()
  @Get('leaderboard')
  @HttpCode(HttpStatus.OK)
  async getLeaderboard() {
    return await this.scoresService.getLeaderboard();
  }
}