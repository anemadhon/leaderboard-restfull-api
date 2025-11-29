export class CreateScoreDto {
  playerName: string;
  score: number;
}

export class LeaderboardResponseDto {
  playerName: string;
  score: number;
}

export class CreateScoreResponseDto {
  id: number;
  playerName: string;
  score: number;
  userId: number;
  createdAt: Date;
}
