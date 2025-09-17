import { Request } from 'express';
import { TokenPayload } from './token-payload';

export interface RequestWithUser extends Request {
  user: TokenPayload;
}
