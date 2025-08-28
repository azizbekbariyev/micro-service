import { Inject, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { LoginDto, LogoutDto, RefreshTokenDto } from './dto/create-auth.dto';
import { type ClientGrpc } from '@nestjs/microservices';

interface AuthServiceGrpc {
  SignIn(data: LoginDto): Observable<any>;
  RefreshToken(data: RefreshTokenDto): Observable<any>;
  SignOut(data: LogoutDto): Observable<any>;
}

@Injectable()
export class AuthService {
  private authServiceGrpc: AuthServiceGrpc;

  constructor(
    @Inject('AUTH_SERVICE')
    private client: ClientGrpc,
  ) {}

  onModuleInit() {
    this.authServiceGrpc = this.client.getService<AuthServiceGrpc>('AuthServiceGrpc');
  }

  signin(loginDto: LoginDto): Observable<any> {
    return this.authServiceGrpc.SignIn(loginDto);
  }

  signout(logoutDto: LogoutDto): Observable<any> {
    return this.authServiceGrpc.SignOut(logoutDto);
  }

  refreshToken(refreshTokenDto: RefreshTokenDto): Observable<any> {
    return this.authServiceGrpc.RefreshToken(refreshTokenDto);
  } 
}
