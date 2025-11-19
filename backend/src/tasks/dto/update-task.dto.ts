import { IsOptional, IsEnum, IsDateString } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';
import { CreateTaskDto, TaskStatusDto } from './create-task.dto';

export class UpdateTaskDto extends PartialType(CreateTaskDto) {
  @IsOptional()
  @IsEnum(TaskStatusDto)
  status?: TaskStatusDto;

  @IsOptional()
  @IsDateString()
  dueDate?: string;
}