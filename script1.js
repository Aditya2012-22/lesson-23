function validate(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;
    const age = document.getElementById('age').value;
    const msgbox = document.getElementById('message');

    let message = '';

    if (email === "") {
        message = 'Please enter an emaail.';
        msgbox.style.color = 'yellow';
    } else if (pass === '') {
        message = 'Password must be at leaast 8 charecters.';
        msgbox.style.color = 'red';
    } else if (age ==='') {
        message = 'Age must be between 12 and 50.';
        msgbox.style.color = 'red';
    }

    else {
        message = 'Login successful!!!';
        msgbox.style.color = 'green';
    }

    msgbox.innerText = message;

}