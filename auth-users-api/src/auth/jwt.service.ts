import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SignJWT, jwtVerify } from 'jose';

export interface JwtPayload {
  sub: string;
  email: string;
}

@Injectable()
export class JwtTokenService {
  private readonly secret: Uint8Array;
  private readonly expiresIn: string;

  constructor(private readonly configService: ConfigService) {
    this.secret = new TextEncoder().encode(
      this.configService.get<string>('JWT_SECRET'),
    );
    this.expiresIn = this.configService.get<string>('JWT_EXPIRES_IN') ?? '1d';
  }

  async sign(payload: JwtPayload): Promise<string> {
    return new SignJWT({ ...payload })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime(this.expiresIn)
      .sign(this.secret);
  }

  async verify(token: string): Promise<JwtPayload> {
    const { payload } = await jwtVerify(token, this.secret);
    return payload as unknown as JwtPayload;
  }
}