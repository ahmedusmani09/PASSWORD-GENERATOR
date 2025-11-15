function generatePassword() {
    let alpha = "abcdefghijklmnopqrstuvwxyz12345678910!@#$%^&*()"
    let str = "";

    for (let i = 0; i <= 8; i++) {
        let nest = Math.floor(Math.random() * alpha.length)
        str += alpha[nest]
    }
    let head = document.getElementById("heading");
    head.innerText = str;
}