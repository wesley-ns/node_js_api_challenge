import fastify from 'fastify';
import { randomUUID } from 'node:crypto';

const server = fastify({
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
      }
    }
  }
});

const courses = [
  {id: '1', title: 'Curso de Node.js'},
  {id: '2', title: 'Curso de React'},
  {id: '3', title: 'Curso de React Native'},
]

server.get('/courses', (request, reply) => {
  return reply.send({courses});
});

server.get('/courses/:id', (request, reply) => {
  type Params = {
    id: string;
  }

  const params = request.params as Params;
  const { id } = params;
  
  const course = courses.find((course) => course.id === id);

  if (course) {
    return reply.send(course);
  }

  return reply.status(404).send();
});

server.post('/courses', (request, reply) => {
  type Body = {
    title: string;
  }

  const body = request.body as Body;
  const { title } = body;
  
  const id = randomUUID();

  courses.push({
    id: id,
    title: title,
  });

  return reply.status(201).send({id});
});

server.listen({port:3333}).then(() => {
  console.log('HTTP Server running');
});