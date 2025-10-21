import { IsString, IsNotEmpty, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Region } from '../../domain/enums/region.enum';

export class SendOtpDto {
  @ApiProperty({ example: '+966501234567' })
  @IsString()
  @IsNotEmpty()
  phone: string;

  @ApiProperty({ enum: Region, example: Region.KSA })
  @IsEnum(Region)
  region: Region;
}

