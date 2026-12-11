import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './api/prisma/prisma.module';
import { StoryModule } from '@/src/api/story/story.module';
@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), StoryModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
  
})
export class AppModule {}
