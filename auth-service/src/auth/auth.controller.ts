import {
  Body,
  Controller,
  Get,
  Logger,
  Param,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import type { Request, Response } from 'express';
import { GrpcMethod } from '@nestjs/microservices';

@Controller('auth')
export class AuthController {
  private readonly logger = new Logger(AuthController.name)
  constructor(
    private readonly authService: AuthService,
  ) {}

  @GrpcMethod('AuthServiceGrpc', 'SignIn')
  async signin(data: { email: string; password: string }) {
    this.logger.log(`User login attempt: ${data.email}`);

    try {
      const result = await this.authService.signin(data.email, data.password);
      this.logger.log(` User login successful: ${data.email}`);
      return result;
    } catch (error) {
      this.logger.error(
        `❌ User login failed: ${data.email} - ${error.message}`,
      );
      return {
        success: false,
        message: error.message,
        accessToken: '',
        refreshToken: '',
        user: null,
      };
    }
  }

  @GrpcMethod('AuthServiceGrpc', 'SignOut')
  async signout(data: { refreshToken: string }) {
    this.logger.log(`🚪 User logout attempt`);

    try {
      const result = await this.authService.signout(data.refreshToken);
      this.logger.log(`✅ User logout successful`);
      return result;
    } catch (error) {
      this.logger.error(`❌ User logout failed: ${error.message}`);
      return {
        success: false,
        message: error.message,
      };
    }
  }

  @GrpcMethod("AuthServiceGrpc", "RefreshToken")
  async refreshToken(data: { refreshToken: string }) {
    this.logger.log(`Token refresh attempt`);

    try {
      const result = await this.authService.refreshToken(data.refreshToken);
      this.logger.log(`Token refreshed successfully`);
      return result;
    } catch (error) {
      this.logger.error(`Token refresh failed: ${error.message}`);
      return {
        success: false,
        message: error.message,
        accessToken: "",
        refreshToken: "",
        user: null,
      };
    }
  }

  @GrpcMethod("AuthServiceGrpc", "ValidateToken")
  async validateToken(data: { token: string }) {
    this.logger.log(`🔍 Token validation attempt`);
    
    try {
      const result = await this.authService.validateToken(data.token);
      return result;
    } catch (error) {
      this.logger.error(`❌ Token validation failed: ${error.message}`);
      return {
        valid: false,
        message: error.message,
        user: null,
      };
    }
  }
}
