import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import cookieParser from 'cookie-parser';

async function start() {
  try {
    const PORT = process.env.PORT || 3011;
    const app = await NestFactory.create(AppModule);

    app.setGlobalPrefix('api');
    app.useGlobalPipes(new ValidationPipe());
    app.use(cookieParser());

    app.connectMicroservice<MicroserviceOptions>({
      transport: Transport.GRPC,
      options: {
        package: 'news',
        protoPath: join(process.cwd(), '/../proto/news.proto'),
        url: '0.0.0.0:50053',
      },
    });

    await app.startAllMicroservices();
    await app.listen(PORT, () => {
      console.log(`✅ REST API running at: http://localhost:${PORT}`);
      console.log(`✅ gRPC microservice running at: 0.0.0.0:50053`);
    });
  } catch (error) {
    console.log(error);
  }
}
start();
