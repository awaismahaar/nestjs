import { Injectable } from '@nestjs/common';

@Injectable()
export class SongsService {
  private readonly songs = [];

  create(song: string) {
    // save the song in the database
    this.songs.push(song);
    // return this.songs;
  }
  findAll() {
    // fetch the songs in the database
    return this.songs;
  }
}
