import { FastifyRequest } from 'fastify';

declare module 'fastify' {
  interface FastifyRequest {
    user?: any; // Adjust the type according to your user object
  }
}
