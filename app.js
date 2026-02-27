let letters = ["A", "B", "C", "D" , "E", 1 , 2, 4 ,5 , 6 , 7 , 8 , 8, 9, 0,"!", "@", "#", "$", "^", "&", "*", "+", "/", "a", "b", "c", "d", "e", "f", "g" ];

const generatePassword = document.getElementById("btn");

let password1 = document.getElementById("password1")
let password2 = document.getElementById("password2")
generatePassword.addEventListener("click", function () {

            password1.textContent = ""
            password2.textContent = ""
    for (i = 1; i <= 15; i++) {

        let randomIndex1 = Math.floor(Math.random()*letters.length);
        let randomIndex2 = Math.floor(Math.random()*letters.length);

        password1.textContent += letters[randomIndex1];
        password2.textContent += letters[randomIndex2];
    }
})
