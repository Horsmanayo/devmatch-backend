import { Injectable } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { Profile } from './interfaces/profile.interface';
import { randomUUID, type UUID } from 'crypto';

@Injectable()
export class ProfilesService {
  private profiles: Profile[] = [
    {
      id: randomUUID(),
      firstName: 'Oni',
      lastName: 'Adeloyin',
      username: 'oni_dev',
      email: 'oni@example.com',
      role: 'Frontend Engineer',
      location: 'Lagos, Nigeria',
      avatar: 'https://i.pravatar.cc/150?img=1',
      isActive: true,
      skills: ['React', 'Next.js', 'TypeScript'],
      createdAt: new Date('2025-01-10'),
      updatedAt: new Date('2025-01-10'),
    },
    {
      id: randomUUID(),
      firstName: 'Aisha',
      lastName: 'Sadiq',
      username: 'aisha_pm',
      email: 'aisha@example.com',
      role: 'Product Manager',
      location: 'Abuja, Nigeria',
      avatar: 'https://i.pravatar.cc/150?img=2',
      isActive: true,
      skills: ['Agile', 'Scrum', 'Roadmapping'],
      createdAt: new Date('2024-11-03'),
    },
    {
      id: randomUUID(),
      firstName: 'Daniel',
      lastName: 'Okeke',
      username: 'dan_backend',
      email: 'daniel@example.com',
      role: 'Backend Engineer',
      location: 'Enugu, Nigeria',
      avatar: 'https://i.pravatar.cc/150?img=3',
      isActive: false,
      skills: ['Node.js', 'NestJS', 'PostgreSQL'],
      createdAt: new Date('2024-09-18'),
      updatedAt: new Date('2024-09-18'),
    },
    {
      id: randomUUID(),
      firstName: 'Fatima',
      lastName: 'Bello',
      username: 'fatima_ui',
      email: 'fatima@example.com',
      role: 'UI/UX Designer',
      location: 'Ibadan, Nigeria',
      avatar: 'https://i.pravatar.cc/150?img=4',
      isActive: true,
      skills: ['Figma', 'UX Research', 'Prototyping'],
      createdAt: new Date('2025-02-01'),
      updatedAt: new Date('2025-02-01'),
    },
  ];

  findAll(isActive?: boolean, username?: string): Profile[] {
    if (isActive !== undefined) {
      console.log(typeof isActive, isActive);
      const neededProfiles = this.profiles.filter(
        (profile) => profile.isActive === isActive,
      );

      return neededProfiles;
    }
    if (username) {
      const neededProfiles = this.profiles.filter((profile) =>
        profile.username.includes(username),
      );

      return neededProfiles;
    }
    return this.profiles;
  }

  findOne(id: UUID): Profile {
    const matchingProfile = this.profiles.find((profile) => profile.id === id);
    if (!matchingProfile) {
      throw new Error(`Profile with id ${id} not found`);
    }
    return matchingProfile;
  }

  create(profile: CreateProfileDto): Profile {
    const newProfile = {
      id: randomUUID(),
      firstName: profile.firstName,
      lastName: profile.lastName,
      username: profile.username,
      email: profile.email,
      role: profile.role ?? '',
      location: profile.location ?? '',
      avatar: profile.avatar ?? '',
      isActive: profile.isActive ?? false,
      skills: profile.skills ?? [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.profiles.push(newProfile);
    return newProfile;
  }

  update(id: UUID, profile: UpdateProfileDto): Profile {
    const profileIndex = this.profiles.findIndex(
      (profile) => profile.id === id,
    );
    if (profileIndex === -1) {
      throw new Error(`Profile with id ${id} is not found`);
    }
    // Destructure to exclude any timestamp fields from being overwritten
    const {
      createdAt,
      updatedAt,
      id: profileId,
      ...safeUpdates
    } = profile as any;
    this.profiles[profileIndex] = {
      ...this.profiles[profileIndex],
      ...safeUpdates,
      updatedAt: new Date(),
    };
    return this.profiles[profileIndex];
  }

  delete(id: UUID): { message: string } {
    const profileIndex = this.profiles.findIndex(
      (profile) => profile.id === id,
    );
    if (profileIndex === -1) {
      throw new Error(`Profile with id ${id} is not found`);
    }
    this.profiles.splice(profileIndex, 1);
    return { message: 'Profile deleted successfully' };
  }
}
