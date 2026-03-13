import { isArray, IsNotEmpty, isString } from 'class-validator';

export class CreateSongsDto {
  @IsNotEmpty()
  @isString()
  readonly title: string;

  @IsNotEmpty()
  @isArray()
  readonly songs: string[];
}
