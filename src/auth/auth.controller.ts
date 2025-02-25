import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { FilterDto, PageDto } from 'src/common/dtos/pagination-dto';
import { FilterPipe } from 'src/common/paginator/paginator.transform.pipe';
import { AuthService } from './auth.service';
import { LoginDto, LoginResponseDto } from './dto/login.dto';
import { SignupDto, SignupResponseDto } from './dto/signup.dto';
import { UpdateUserDto } from './dto/update-user-dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /** Customer Login */
  @Post('login')
  @ApiOperation({ summary: 'Login' })
  @ApiBody({
    type: LoginDto,
    description: 'Json structure for customer login',
  })
  @ApiResponse({
    status: 200,
    description: 'Ok Response!',
    type: LoginResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'UNAUTHORIZED',
  })
  @ApiResponse({
    status: 400,
    description: 'BAD_REQUEST',
  })
  async login(@Body() customerLoginDto: LoginDto) {
    return this.authService.login(customerLoginDto);
  }

  /** Customer signup */
  @Post('signup')
  @ApiOperation({ summary: 'Signup' })
  @ApiBody({
    type: SignupDto,
    description: 'Json structure for customer signup',
  })
  @ApiResponse({
    status: 200,
    description: 'Ok Response!',
    type: SignupResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'UNAUTHORIZED',
  })
  @ApiResponse({
    status: 400,
    description: 'BAD_REQUEST',
  })
  async signup(@Body() signupDto: SignupDto): Promise<SignupResponseDto> {
    return this.authService.signup(signupDto);
  }

  @Get('profiles')
  async findAll(
    @Query() query: PageDto,
    @Query(new FilterPipe()) filter: FilterDto,
  ) {
    const { page, limit } = query;
    return this.authService.findAll(page, limit, filter);
  }

  @Patch('profile/:id')
  @ApiOperation({ summary: 'Update User' })
  @ApiResponse({ status: 200, description: 'User updated successfully' })
  @ApiResponse({ status: 400, description: 'Invalid request data' })
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return await this.authService.update(id, updateUserDto);
  }

  // @Post('forget-password')
  // @ApiOperation({ summary: 'Forget password' })
  // @ApiBody({ type: ForgetPasswordDto })
  // @ApiResponse({
  //   status: 201,
  //   description: 'Password reset link sent',
  // })
  // @ApiResponse({
  //   status: 403,
  //   description: 'Forbidden',
  // })
  // async forgetPassword(@Body() forgetPasswordDto: ForgetPasswordDto) {
  //   return await this.authService.forgetPassword(forgetPasswordDto);
  // }
}
