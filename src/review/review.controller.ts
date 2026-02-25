import { Body, Controller, Post } from '@nestjs/common';
import { ReviewService } from './review.service';
import { MovieDto } from 'src/movie/dto/movie.dto';
import { MovieEntity } from 'src/movie/entities/movie.entity';
import { MovieService } from 'src/movie/movie.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Controller('reviews')
export class ReviewController {
  constructor(private readonly revirwService: ReviewService) {}

  @Post()
  create(@Body() dto: CreateReviewDto) {
    return this.revirwService.create(dto);
  }
}
