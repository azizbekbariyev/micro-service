import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  UsePipes,
  ValidationPipe,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from "@nestjs/swagger";
import { Observable } from "rxjs";
import { AuthService } from "./auth.service";
import { LoginDto, RefreshTokenDto, LogoutDto } from "./dto/create-auth.dto";
import { JwtAuthGuard } from "src/common/guards/user.guard";

@ApiTags("Authentication")
@Controller("auth")
@UsePipes(new ValidationPipe({ transform: true, whitelist: true }))
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("/login")
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "User Login" })
  @ApiBody({ type: LoginDto })
  @ApiResponse({
    status: 200,
    description: "User login successful",
    schema: {
      example: {
        success: true,
        message: "User login successful",
        accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        refreshToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        user: {
          id: 1,
          email: "azizbekbariyev35@gmail.com",
          fullName: "Dr. John Smith",
          role: "user",
          is_active: true,
        },
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: "Invalid credentials or account not active",
  })
  login(@Body() loginDto: LoginDto): Observable<any> {
    return this.authService.signin(loginDto);
  }

  @Post("refresh")
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "Refresh Token" })
  @ApiBody({ type: RefreshTokenDto })
  @ApiResponse({
    status: 200,
    description: "Token refreshed successfully",
  })
  @ApiResponse({
    status: 401,
    description: "Invalid refresh token",
  })
  refreshToken(@Body() refreshTokenDto: RefreshTokenDto): Observable<any> {
    return this.authService.refreshToken(refreshTokenDto);
  }

  @Post("logout")
  @UseGuards(JwtAuthGuard) // logout ham guard bilan himoyalangan
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: "User Logout" })
  @ApiBody({ type: LogoutDto })
  @ApiResponse({
    status: 200,
    description: "User logout successful",
  })
  @ApiResponse({
    status: 400,
    description: "Invalid refresh token",
  })
  signOutUser(@Body() logoutDto: LogoutDto): Observable<any> {
    return this.authService.signout(logoutDto);
  }
}
