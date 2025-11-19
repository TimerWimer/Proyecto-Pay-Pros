import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { User } from '../common/decorators/user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  async findAll(@User() user: any) {
    return this.tasksService.findAll(user.userId);
  }

  @Get(':id')
  async findOne(@User() user: any, @Param('id', ParseIntPipe) id: number) {
    return this.tasksService.findOne(user.userId, id);
  }

  @Post()
  async create(@User() user: any, @Body() dto: CreateTaskDto) {
    return this.tasksService.create(user.userId, dto);
  }

  @Put(':id')
  async update(
    @User() user: any,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTaskDto,
  ) {
    return this.tasksService.update(user.userId, id, dto);
  }

  @Delete(':id')
  async remove(@User() user: any, @Param('id', ParseIntPipe) id: number) {
    return this.tasksService.remove(user.userId, id);
  }
}