import { Service } from '@angular/core';

@Service()
export class Auth {
  login(email: string, password: string): void {
    console.log('sadasd', { email, password });
  }
}
