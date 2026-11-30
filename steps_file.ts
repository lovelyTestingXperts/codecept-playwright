// in this file you can append custom step methods to 'I' object
import { actor } from 'codeceptjs';
import config from './config/index';
import { routes } from './config/routes';

export default function() {
  return actor({

    // Define custom steps here, use 'this' to access default methods of I.
    login(username: string = config.admin.username, password: string = config.admin.password) {
      this.amOnPage(routes.auth.login);
      this.waitForElement('input[name="username"]', config.timeouts.default);
      this.fillField('input[name="username"]', username);
      this.fillField('input[name="password"]', password);
      this.click('button[type="submit"]');
    }

  });
}
