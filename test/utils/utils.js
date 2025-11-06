import LoginPage from '../pageobjects/login.page.js';
import { USERS } from '../data/users.js';

export async function loginAsStandardUser() {
    await LoginPage.open();
    await LoginPage.login(USERS.standard.username, USERS.standard.password);
}
