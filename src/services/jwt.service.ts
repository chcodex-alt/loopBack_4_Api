import * as jwt from 'jsonwebtoken';

const SECRET = 'mysecretkey';

export function generateToken(user: any): string {
  return jwt.sign(
    {id: user.id, email: user.email},
    SECRET,
    {expiresIn: '1d'}
  );
}
