import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { FastifyRequest } from 'fastify';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class MultipartInterceptor implements NestInterceptor {
  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest<FastifyRequest>();

    if (request.isMultipart()) {
      const fields: Record<string, any> = {};
      const files: Record<
        string,
        { buffer: Buffer; filename: string; mimetype: string }
      > = {};

      for await (const part of request.parts()) {
        if (part.file) {
          const fileBuffer = await part.toBuffer();
          files[part.fieldname] = {
            buffer: fileBuffer,
            filename: part.filename,
            mimetype: part.mimetype,
          };
        } else {
          fields[part.fieldname] = (part as any).value || '';
        }
      }

      // Attach fields & files to the request body
      request.body = { fields, files };
    }

    return next.handle().pipe(map((data) => data));
  }
}
