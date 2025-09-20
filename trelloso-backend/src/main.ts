import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { writeFileSync } from 'node:fs';
import { stringify } from 'yaml';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global validation
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
  );

  // Swagger setup
  const config = new DocumentBuilder()
    .setTitle('Trelloso API')
    .setDescription('API for Trello-like application')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  try {
    const generatedYaml = stringify(document, { indent: 2 });
    writeFileSync('./swagger.yaml', generatedYaml, 'utf8');
    console.log('swagger.yaml generated successfully!');
  } catch (err) {
    console.error('Error when generating swagger.yaml:', err);
  }

  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT || 3000);
}
void bootstrap();
