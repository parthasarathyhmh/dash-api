import { PartialType } from '@nestjs/swagger';
import { SignupDto } from './signup.dto';

export class UpdateUserDto extends PartialType(SignupDto) {}
