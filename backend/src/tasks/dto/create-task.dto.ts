import { IsNotEmpty, IsOptional, IsEnum, IsDateString } from 'class-validator';

export enum TaskStatusDto {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
}

export class CreateTaskDto {
  @IsNotEmpty()
  title: string;

  @IsOptional()
  description?: string;

  @IsOptional()
  @IsDateString()
  dueDate?: string; // ISO date string

  @IsOptional()
  @IsEnum(TaskStatusDto)
  status?: TaskStatusDto;
}