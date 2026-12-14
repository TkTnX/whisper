import { PrismaService } from '@/src/api/prisma/prisma.service';
import { CreateStoryDTO } from '@/src/api/story/dto';
import { Injectable } from '@nestjs/common';

@Injectable()
export class StoryService {
  public constructor(private readonly prismaService: PrismaService) {}

  public async getStories() {
    const stories = await this.prismaService.story.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    });
    return stories || [];
  }

  public async createStory(dto: CreateStoryDTO, file?: Express.Multer.File) {
    let image: undefined | string = undefined;
    if (file) {
      image = file.filename;
    }

    return await this.prismaService.story.create({
      data: {
        text: dto.text,
        title: dto.title,
        image: image ? `http://localhost:3333/uploads/${image}` : undefined,
      },
    });
  }
}
