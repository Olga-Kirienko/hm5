// 1
const baseElement = {
    click() {
        console.log('Клик по элементу');
    }
}

const loginButton = {
    locator: '#login',
    text: 'Войти',
    __proto__: baseElement
}

loginButton.click();

//2
const testRunner = {
    testName: 'Login API Test',
    
    run: function() {
        setTimeout(() => {
            console.log(`Запускаю тест: ${this.testName}`); 
        }, 1000)
    }
}

testRunner.run();

//3
const fwConfig = {
    _timeout: 5000,

    get timeout() {
        return `Текущий таймаут: ${this._timeout}`;
    },

    set timeout(value) {
        if (value < 0 || typeof value !== 'number') {
            throw new Error('Некорректный таймаут');
        } else {
            this._timeout = value;
        }
    }
}

// fwConfig.timeout = -10 // скрипт падает, вывод в консоли: Error: Некорректный таймаут
fwConfig.timeout = 10000;
console.log(fwConfig.timeout);


//4
class BasePage {
    static environment = 'QA'

    open(url) {
        console.log(`Открываю страницу: ${url} на окружении ${BasePage.environment}`);
        }
}

class LoginPage extends BasePage {
    #passwordInput

    constructor() {
        super()

        this.loginInput = '#user'
        this.#passwordInput = '#pass'
    }

    fillForm(user, password) {
            console.log(`Вводим логин ${user} в поле ${this.loginInput}`);
            console.log(`Вводим пароль ${password} в поле ${this.#passwordInput}`);
        }
}

const page = new LoginPage();
page.open('https://test.com/login');
page.fillForm('admin', '12345');

// page.#passwordInput// скрипт ругается: SyntaxError: Private field '#passwordInput' must be declared in an enclosing class