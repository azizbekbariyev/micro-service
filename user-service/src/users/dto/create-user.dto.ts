import { IsString, IsNotEmpty, IsEmail, IsBoolean, IsOptional } from 'class-validator';

export class CreateUserDto {
    @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsString()
  @IsNotEmpty()
  username: string;

    @IsEmail()
    @IsNotEmpty()
  email: string;

    @IsString()
    @IsNotEmpty()
  phone: string;

    @IsString()
    @IsNotEmpty()
  hashedPassword: string;

    @IsBoolean()
    @IsOptional()
  isActive: boolean;

    @IsString()
    @IsOptional()
  hashedRefreshToken: string;

    @IsString()
    @IsOptional()
  activationLink: string;
}
