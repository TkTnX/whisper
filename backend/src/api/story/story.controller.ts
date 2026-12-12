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
import { Multer } from 'multer';

@Controller('stories')
export class StoryController {
  public constructor(private readonly storyService: StoryService) {}

  @Get()
  public getStories() {
    return this.storyService.getStories()
    }


  @Post()
  @UseInterceptors(FileInterceptor('file'))
  public createStory(
    @Body() dto: CreateStoryDTO,
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addMaxSizeValidator({ maxSize: 5 * 1024 * 1024 })
        .addFileTypeValidator({ fileType: /^image\/(jpeg|png|webp)$/ })
        .build({
          errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
          fileIsRequired: false,
        }),
    )
    file: Express.Multer.File,
  ) {
    return this.storyService.createStory(dto, file);
  }
}
