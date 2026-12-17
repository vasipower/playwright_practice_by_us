class LoginPage{

constructor(page){

this.page=page;
this.userNameInput=page.locator('#user-name');
this.passInput=page.locator('#password');
this.loginBtn=page.locator('#login-button');
}


async loginMethod(user,pass){

    await this.userNameInput.fill(user);

  await this.passInput.fill(pass);

    await this.loginBtn.click();

}


}
module.exports = { LoginPage };