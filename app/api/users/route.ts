import { NextRequest, NextResponse } from 'next/server';
import { UserController } from '@/core/adapters/in/controllers/UserController';
import { logger } from '@/logger';

const userController = new UserController();

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const name = searchParams.get('name') || undefined;
  const email = searchParams.get('email') || undefined;
  
  logger.info(
    {method: 'GET', path: '/api/users', filters: {name, email}}, 
    '[API Route] Incoming request to GET /api/users'
  );

  try {
    const users = await userController.getUsers({ name, email });

    logger.info(
      {method: 'GET', path: '/api/users', count: users.length, status: 200}, 
      '[API Route] Successfully processed GET /api/users'
    );

    return NextResponse.json(users, { status: 200 });
  } catch (error) {
    logger.error(
      {method: 'GET', path: '/api/users', error, status: 500}, 
      '[API Route] Error processing GET /api/users'
    );
    
    return NextResponse.json(
      { error: 'Failed to fetch users', details: String(error) },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  logger.info(
    {method: 'POST', path: '/api/users'}, 
    '[API Route] Incoming request to POST /api/users'
  );

  try {
    const body = await request.json();
    
    if (!body.name || !body.email) {
      logger.warn(
        {method: 'POST', path: '/api/users', body, status: 400}, 
        '[API Route] Validation failed: missing required fields'
      );
      
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      );
    }

    const user = await userController.createUser({
      id: body.id,
      name: body.name,
      email: body.email
    });

    logger.info(
      {method: 'POST', path: '/api/users', userId: user.id, status: 201}, 
      '[API Route] Successfully processed POST /api/users'
    );

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    logger.error(
      {method: 'POST', path: '/api/users', error, status: 500}, 
      '[API Route] Error processing POST /api/users'
    );
    
    return NextResponse.json(
      { error: 'Failed to create user', details: String(error) },
      { status: 500 }
    );
  }
}
