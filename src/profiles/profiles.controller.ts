import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  Put,
  HttpCode,
  HttpStatus,
  NotFoundException,
  ParseUUIDPipe,
} from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfilesService } from './profiles.service';
import * as ProfileInterface from './interfaces/profile.interface';
import type { UUID } from 'crypto';

@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}
  //get all profiles
  @Get()
  findAll(
    @Query('isActive') isActive?: boolean,
    @Query('username') username?: string,
  ): ProfileInterface.Profile[] {
    return this.profilesService.findAll(isActive, username);
  }

  //get a profile by id
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: UUID): ProfileInterface.Profile {
    try {
      return this.profilesService.findOne(id);
    } catch (error) {
      throw new NotFoundException(error.message);
    }
  }

  //create a profile
  @Post()
  create(@Body() body: CreateProfileDto): ProfileInterface.Profile {
    return this.profilesService.create(body);
  }

  //update a profile
  @Put(':id')
  update(
    @Param('id', ParseUUIDPipe) id: UUID,
    @Body() body: UpdateProfileDto,
  ): ProfileInterface.Profile {
    try {
      return this.profilesService.update(id, body);
    } catch (error) {
      throw new NotFoundException(error.message);
    }
  }

  //delete a profile
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseUUIDPipe) id: UUID): void {
    try {
      this.profilesService.delete(id);
    } catch (error) {
      throw new NotFoundException(error.message);
    }
  }
}
