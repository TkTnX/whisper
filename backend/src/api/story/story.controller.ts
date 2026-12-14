import {
  Body,
  Controller,
  Get,
  HttpStatus,
  ParseFilePipeBuilder,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { StoryService } from './story.service';
import { CreateStoryDTO } from '@/src/api/story/dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage, Multer } from 'multer';
import { extname } from 'node:path';

@Controller('stories')
export class StoryController {
  public constructor(private readonly storyService: StoryService) {}

  @Get()
  public getStories() {
    return this.storyService.getStories();
  }

  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './upload',
        filename: (req, file, cb) => {
          const uniqueName =
            `${Date.now()}-${Math.round(Math.random() * 1e9)}` +
            extname(file.originalname);

          cb(null, uniqueName);
        },
      }),
    }),
  )
  public createStory(
    @Body() dto: CreateStoryDTO,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.storyService.createStory(dto, file);
  }
}
