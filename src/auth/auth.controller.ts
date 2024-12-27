import { Body, Controller, Post } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto, LoginResponseDto } from './dto/login.dto';
import { SignupDto, SignupResponseDto } from './dto/signup.dto';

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

  // @Get('profile')
  // @UseGuards(AuthGuard)
  // async getProfile(@Req() request: FastifyRequest) {
  //   return this.authService.getProfile(request.user);
  // }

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
  async signup(@Body() signupDto: SignupDto) {
    return this.authService.signup(signupDto);
  }

  // @Get('/getcurrentuserrolename/:id')
  // @UseGuards(AuthGuard)
  // getCurrentUserRoleName(@Param('id') id: string) {
  //   return this.authService.getCurrentUserRoleName(id);
  // }

  // @Post('forget-password')
  // @ApiOperation({ summary: 'Forget password' })
  // @ApiBody({ type: ForgetPasswordDto })
  // @ApiResponse({
  //   status: 201,
  //   description: 'Created',
  //   schema: {
  //     properties: {
  //       message: {
  //         type: 'string',
  //         example: 'Password reset link sent',
  //       },
  //     },
  //   },
  // })
  // @ApiResponse({
  //   status: 403,
  //   description: 'Forbidden',
  // })
  // async forgetPassword(@Body() forgetPasswordDto: ForgetPasswordDto) {
  //   return await this.authService.forgetPassword(forgetPasswordDto);
  // }

  // @Post('reset-password')
  // @ApiOperation({ summary: 'Reset password' })
  // @ApiBody({ type: ResetPasswordDto })
  // @ApiResponse({
  //   status: 201,
  //   description: 'Created',
  //   schema: {
  //     properties: {
  //       message: { type: 'string', example: 'Password updated successfully' },
  //     },
  //   },
  // })
  // @ApiResponse({
  //   status: 401,
  //   description: 'Unauthorized',
  // })
  // @ApiResponse({
  //   status: 400,
  //   description: 'Bad Request',
  // })
  // @ApiResponse({
  //   status: 403,
  //   description: 'Forbidden',
  // })
  // async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
  //   return await this.authService.resetPassword(resetPasswordDto);
  // }
}
