import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MinLength,
} from 'class-validator';

export class CreateStoryDTO {
  @IsNotEmpty({ message: 'Заголовок обязателен!' })
  @IsString({ message: 'Заголовок должен быть строкой' })
  @Length(1, 100, { message: 'Заголовок должен быть от 1 до 100 символов' })
  title!: string;

  @IsNotEmpty({ message: 'Текст обязателен!' })
  @IsString({ message: 'Текст должен быть строкой' })
  @Length(100, 5000, { message: 'Текст должен быть от 100 до 5000 символов' })
  text!: string;

  @IsNotEmpty({ message: 'Теги обязательны' })
  @IsString({ message: 'Теги должны быть строкой' })
  @MinLength(1, { message: 'Заголовок должен быть от 1 до 100 символов' })
  tags!: string;

  @IsOptional()
  file?: File;
}
