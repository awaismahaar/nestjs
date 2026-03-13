import { Controller, Delete, Get, Post, Put } from '@nestjs/common';
import { SongsService } from './songs.service';

@Controller('songs')
export class SongsController {
  constructor(private songsService: SongsService) {}
  @Post()
  create(): void {
    this.songsService.create('I Love you');
  }
  @Get()
  findAll(): never[] {
    return this.songsService.findAll();
  }
  @Get(':id')
  findOne(): string {
    return 'This action returns one song base on id';
  }
  @Put(':id')
  update(): string {
    return 'This action update one song base on id';
  }
  @Delete(':id')
  delete(): string {
    return 'This action delete one song base on id';
  }
}
