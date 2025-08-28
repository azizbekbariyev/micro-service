import {
  BadRequestException,
  Inject,
  Injectable,
  OnModuleInit,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { Request, Response } from 'express';
import type { ClientGrpc } from '@nestjs/microservices';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { firstValueFrom } from 'rxjs';

interface UserServiceClient {
  GetUserById(data: { id: number }): any;
  CreateUser(data: CreateUserDto): any;
  FindByLink(data: { link: string }): any;
  UpdateUser(data: { id: number; [key: string]: any }): any;
  FindByEmail(data: { email: string }): any;
  FindById(data: { id: number }): any;
  UpdateRefreshToken(data: { id: number; hashedRefreshToken: string }): any;
  ClearRefreshToken(data: { id: number }): any;
}

@Injectable()
export class AuthService implements OnModuleInit {
  private userServiceClient: UserServiceClient;

  constructor(
    @Inject('USER_SERVICE')
    private client: ClientGrpc,
    private jwtService: JwtService,
  ) {}

  onModuleInit() {
    this.userServiceClient =
      this.client.getService<UserServiceClient>('UserServiceGrpc');
  }

  async signin(email: string, password: string) {
    try {
      console.log(email, password);
      const userResponse = (await firstValueFrom(
        this.userServiceClient.FindByEmail({ email })
      )) as any;

      if (!userResponse || !userResponse.id) {
        throw new UnauthorizedException("User not found");
      }

      const user = userResponse;
      console.log(user);

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        throw new UnauthorizedException("Invalid password");
      }

      if (!user.isActive) {
        throw new UnauthorizedException("Invalid password");
      }

      const { accessToken, refreshToken } = await this.generateTokenUser(user);

      const hashedRefreshToken = await bcrypt.hash(refreshToken, 7);
      await firstValueFrom(
        this.userServiceClient.UpdateRefreshToken({
          id: user.id,
          hashedRefreshToken: hashedRefreshToken,
        })
      );

      return {
        success: true,
        message: "User login successful",
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
          isActive: user.isActive,
          role: user.role,
        },
      };
    } catch (error) {
      console.error(" User login error:", error.message);
      throw new UnauthorizedException("Invalid user credentials");
    }
  }

  async signout(refreshToken: string) {
    try {
      if (!refreshToken) {
        throw new BadRequestException("Refresh token topilmadi");
      }

      const payload = await this.jwtService.verifyAsync(refreshToken, {
        secret: process.env.REFRESH_TOKEN_KEY,
      });

      await firstValueFrom(
        this.userServiceClient.ClearRefreshToken({
          id: payload.id,
        })
      );

      return {
        success: true,
        message: "User muvaffaqiyatli logout qilindi",
      };
    } catch (error) {
      console.error("User logout error:", error.message);
      throw new BadRequestException("Logout jarayonida xatolik yuz berdi");
    }
  }

  async refreshToken(refreshToken: string) {
    try {
      const payload = await this.jwtService.verifyAsync(refreshToken, {
        secret: process.env.REFRESH_TOKEN_KEY,
      });

      const tokens = await this.generateTokenUser(payload);

      return {
        success: true,
        message: "Tokens refreshed successfully",
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        user: {
          id: payload.id,
          email: payload.email,
          role: payload.role,
          fullName: payload.fullName,
          isActive: payload.isActive,
        },
      };
    } catch (error) {
      console.error("Refresh token error:", error.message);
      throw new UnauthorizedException("Invalid refresh token");
    }
  }

  async validateToken(token: string) {
    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: process.env.ACCESS_TOKEN_KEY,
      });
      return {
        valid: true,
        message: "Token is valid",
        user: {
          id: payload.id,
          email: payload.email,
          role: payload.role,
          fullName: payload.fullName,
          isActive: payload.isActive,
        },
      };
    } catch (error) {
      console.error("Token validation error:", error.message);
      return {
        valid: false,
        message: "Invalid token",
        user: null,
      };
    }
  }
 
  async generateTokenUser(user: any) {
    const payload = {
      id: user.id,
      email: user.email,
      is_active: user.is_active,
      role: user.role, // Array bo'lishi shart emas
    };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: process.env.USER_ACCESS_TOKEN_KEY,
        expiresIn: process.env.USER_ACCESS_TOKEN_TIME,
      }),
      this.jwtService.signAsync(payload, {
        secret: process.env.USER_REFRESH_TOKEN_KEY,
        expiresIn: process.env.USER_REFRESH_TOKEN_TIME,
      }),
    ]);

    return { accessToken, refreshToken };
  }
}