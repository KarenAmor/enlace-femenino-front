import { NextRequest, NextResponse } from 'next/server';
import { UserController } from '@/core/adapters/in/controllers/UserController';
import { logger } from '@/logger';

const userController = new UserController();

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    logger.info(
      {method: 'GET', path: `/api/users/${id}`, userId: id}, 
      '[API Route] Incoming request to GET /api/users/:id'
    );

    if (!id) {
      logger.warn(
        {method: 'GET', path: '/api/users/:id', status: 400}, 
        '[API Route] Validation failed: missing user ID'
      );
      
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const user = await userController.getUserByID(id);

    if (!user) {
      logger.warn(
        {method: 'GET', path: `/api/users/${id}`, userId: id, status: 404}, 
        '[API Route] User not found'
      );
      
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    logger.info(
      {method: 'GET', path: `/api/users/${id}`, userId: user.id, status: 200}, 
      '[API Route] Successfully processed GET /api/users/:id'
    );

    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    logger.error(
      {method: 'GET', path: '/api/users/:id', error, status: 500}, 
      '[API Route] Error processing GET /api/users/:id'
    );
    
    return NextResponse.json(
      { error: 'Failed to fetch user', details: String(error) },
      { status: 500 }
    );
  }
}
