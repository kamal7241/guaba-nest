import { Controller, Get, Post, Put, Body, Param, Query, HttpCode, HttpStatus } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateUserCommand } from '../../application/commands/create-user.command';
import { VerifyUserCommand } from '../../application/commands/verify-user.command';
import { GetUserQuery } from '../../application/queries/get-user.query';
import { GetUsersQuery } from '../../application/queries/get-users.query';

@Controller('users')
export class UserController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createUser(@Body() createUserDto: any) {
    const command = new CreateUserCommand(
      createUserDto.email,
      createUserDto.firstName,
      createUserDto.lastName,
      createUserDto.userType,
      createUserDto.region,
      createUserDto.phone,
      createUserDto.phoneCountryCode,
      createUserDto.dateOfBirth,
      createUserDto.gender,
      createUserDto.bio,
      createUserDto.preferences
    );

    const userId = await this.commandBus.execute(command);
    
    return {
      success: true,
      data: { userId },
      message: 'User created successfully'
    };
  }

  @Put(':id/verify')
  @HttpCode(HttpStatus.OK)
  async verifyUser(
    @Param('id') userId: string,
    @Body() verifyUserDto: { 
      verificationType: 'EMAIL' | 'PHONE',
      verificationCode: string,
      requesterId: string,
      requesterType: 'user' | 'admin' | 'system'
    }
  ) {
    const command = new VerifyUserCommand(
      userId, 
      verifyUserDto.verificationType,
      verifyUserDto.verificationCode,
      verifyUserDto.requesterId,
      verifyUserDto.requesterType
    );
    
    await this.commandBus.execute(command);
    
    return {
      success: true,
      message: 'User verified successfully'
    };
  }

  @Get(':id')
  async getUser(
    @Param('id') userId: string,
    @Query('requesterId') requesterId: string,
    @Query('requesterType') requesterType: 'user' | 'admin' | 'system' = 'user',
    @Query('includeProfile') includeProfile: boolean = true,
    @Query('includePermissions') includePermissions: boolean = false
  ) {
    const query = new GetUserQuery(
      userId,
      requesterId,
      requesterType,
      includeProfile,
      includePermissions
    );
    const user = await this.queryBus.execute(query);
    
    return {
      success: true,
      data: user
    };
  }

  @Get()
  async getUsers(
    @Query('type') type?: string,
    @Query('status') status?: string,
    @Query('region') region?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number
  ) {
    const query = new GetUsersQuery(type, status, region, page, limit);
    const result = await this.queryBus.execute(query);
    
    return {
      success: true,
      data: result
    };
  }
}
