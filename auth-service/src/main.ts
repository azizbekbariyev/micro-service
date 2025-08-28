import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { join } from 'path';

async function start() {
  try {
    const PORT = process.env.PORT || 3010;
    const app = await NestFactory.create(AppModule);

    app.setGlobalPrefix('api');
    app.useGlobalPipes(new ValidationPipe());
    app.use(cookieParser());

    app.connectMicroservice<MicroserviceOptions>({
      transport: Transport.GRPC,
      options: {
        package: 'auth',
        protoPath: join(__dirname, '../../proto/auth.proto'),
        url: '0.0.0.0:50051',
      },
    });

    await app.startAllMicroservices();
    await app.listen(PORT, () => {
      console.log(`✅ REST API running at: http://localhost:${PORT}`);
      console.log(`✅ gRPC microservice running at: 0.0.0.0:50051`);
    });
  } catch (error) {
    console.log(error)
  }
}
start();
