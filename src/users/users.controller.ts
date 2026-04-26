import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ServerResponse } from 'http';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post("/createUser")
  async create(@Body() createUserDto: CreateUserDto) {
    let userExists = await this.usersService.findOne(createUserDto.email);
    if (userExists) {
      return {
        statusCode: 400,
        message: 'User with this email already exists',
        data : null
      }
      
    }
    let user = await this.usersService.create(createUserDto);
    return {
      statusCode: 201,
      message: 'User created successfully',
      data: user
    };
  }

  @Get("/getAllUsers")
  findAll() {
    let users = this.usersService.findAll();
    return {
      statusCode: 200,
      message: 'Users retrieved successfully',
      data: users
    };
  }

  @Get('/getOneUser/:id')
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    let user = this.usersService.findOneById(id); 
    return {
      statusCode: 200,
      message: 'User retrieved successfully',
      data: user
    };
  }

  @Patch('/updateUser/:id')
  update(@Param('id', new ParseUUIDPipe()) id: string, @Body() updateUserDto: UpdateUserDto) {
    let update = this.usersService.update(id, updateUserDto); 
    return {
      statusCode: 200,
      message: 'User updated successfully',
      data: update
    }
  }

  @Delete('/deleteUser/:id')
  remove(@Param('id', new ParseUUIDPipe()) id: string) {
    let result = this.usersService.remove(id);
    return {
      statusCode: 200,
      message: 'User deleted successfully',
      data: result
    }
  }
}
