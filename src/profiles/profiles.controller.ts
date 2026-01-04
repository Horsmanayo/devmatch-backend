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
} from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfilesService } from './profiles.service';

@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}
  //get all profiles
  @Get()
  findAll(
    @Query('isActive') isActive?: boolean,
    @Query('username') username?: string,
  ): ProfilesService {
    return this.profilesService.findAll(
      isActive,
      username,
    ) as unknown as ProfilesService;
  }

  //get a profile by id
  @Get(':id')
  findOne(@Param('id') id: string): ProfilesService {
    const profileId = parseInt(id);
    return this.profilesService.findOne(
      profileId,
    ) as unknown as ProfilesService;
  }

  //create a profile
  @Post()
  create(@Body() body: CreateProfileDto): ProfilesService {
    return this.profilesService.create(body) as unknown as ProfilesService;
  }

  //update a profile
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() body: UpdateProfileDto,
  ): ProfilesService {
    const profileId = parseInt(id);
    return this.profilesService.update(
      profileId,
      body,
    ) as unknown as ProfilesService;
  }

  //delete a profile
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): ProfilesService {
    const profileId = parseInt(id);
    return this.profilesService.delete(profileId) as unknown as ProfilesService;
  }
}
