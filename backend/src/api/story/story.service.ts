import { PrismaService } from '@/src/api/prisma/prisma.service';
import { CreateStoryDTO } from '@/src/api/story/dto';
import { Injectable } from '@nestjs/common';

@Injectable()
export class StoryService {
    public constructor(private readonly prismaService: PrismaService) { }
    
    public async createStory(dto: CreateStoryDTO, file?: Express.Multer.File) {
        let image: undefined | string = undefined
        if (file) {
            image = file.path
        }


        return await this.prismaService.story.create({
            data: {
                text: dto.text,
                title: dto.title,
                image
            }
        })
    }
}
