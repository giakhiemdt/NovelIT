import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post } from '@nestjs/common';
import type { Novel } from '@prisma/client';

import { CreateNovelDto, UpdateNovelDto } from './novel.dto';
import { NovelsService } from './novels.service';

@Controller('novels')
export class NovelsController {
  constructor(private readonly novelsService: NovelsService) {}

  @Get()
  findAll(): Promise<Novel[]> {
    return this.novelsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Novel> {
    return this.novelsService.findOne(id);
  }

  @Post()
  create(@Body() input: CreateNovelDto): Promise<Novel> {
    return this.novelsService.create(input);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() input: UpdateNovelDto): Promise<Novel> {
    return this.novelsService.update(id, input);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): Promise<void> {
    return this.novelsService.remove(id);
  }
}
