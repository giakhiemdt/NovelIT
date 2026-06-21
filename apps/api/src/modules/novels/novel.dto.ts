import { IsOptional, IsString, Length, MaxLength } from 'class-validator';

export class CreateNovelDto {
  @IsString()
  @Length(1, 160)
  name!: string;

  @IsString()
  @Length(1, 180)
  slug!: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;
}

export class UpdateNovelDto {
  @IsOptional()
  @IsString()
  @Length(1, 160)
  name?: string;

  @IsOptional()
  @IsString()
  @Length(1, 180)
  slug?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;
}
