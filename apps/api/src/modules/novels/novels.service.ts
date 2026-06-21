import { Injectable, NotFoundException } from '@nestjs/common';
import type { Novel } from '@prisma/client';

import { PrismaService } from '../../common/prisma/prisma.service';
import type { CreateNovelDto, UpdateNovelDto } from './novel.dto';

@Injectable()
export class NovelsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(): Promise<Novel[]> {
    return this.prisma.novel.findMany({ orderBy: { updatedAt: 'desc' } });
  }

  async findOne(id: string): Promise<Novel> {
    const novel = await this.prisma.novel.findUnique({ where: { id } });
    if (!novel) {
      throw new NotFoundException(`Novel ${id} was not found`);
    }
    return novel;
  }

  create(input: CreateNovelDto): Promise<Novel> {
    return this.prisma.novel.create({ data: input });
  }

  async update(id: string, input: UpdateNovelDto): Promise<Novel> {
    await this.findOne(id);
    return this.prisma.novel.update({ where: { id }, data: input });
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.prisma.novel.delete({ where: { id } });
  }
}
