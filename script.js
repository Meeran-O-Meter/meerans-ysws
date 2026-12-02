//Redirecting za user the sign in/up section that they literally would've reached if they scrolled, like 1cm.
document.getElementById("lockButton").addEventListener("click", () => {
    document.getElementById("authSection").scrollIntoView(
        {behavior: "smooth"}
    )
});

// Sign up logic gogogogo
const signUpForm = document.getElementById("signUpForm");

signUpForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("No refereshing happened, hell yeah!");

    //Grabbing za user dataaaaa
    const userName = document.getElementById("signUpName").value.trim();
    const password = document.getElementById("signUpPassword").value.trim();
    const confirmPassword = document.getElementById("signUpPasswordConfirm").value.trim();
    alert( password + userName + confirmPassword);

    //Checking the password i'm so hyped rn, this so fun
    //userName is empty
    if (userName === "") {
        alert("Nuh uh, you can't be incognito! Enter your legal name please :)")
    }
    //Password isn't 1234
    if (password !== "1234"){
        alert("Not so lazy! At least read the instructions silly, only 1234 is accepted as your password.")
    }
    //Passwod Confirmation
    if (password !== confirmPassword) {
        alert("Nope! Please check both passwords are identical!");
        return;
    }

    //Storing the user data!
    const name = {name: userName, hours: 0};
    localStorage.setItem("userData", JSON.stringify(name));
});

//Now, sign in.
const signInForm = document.getElementById("signInForm");

signInForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const signInUserName = document.getElementById("signInName").value.trim();
    const signInPassword = document.getElementById("signInPassword").value.trim();
    console.log(signInUserName);

    //Let's go gamb--I mean validate!
    const userData = JSON.parse(localStorage.getItem("userData"));
    if (!userData){
        alert("No user accounts found, please create a new one.")
    }

    if (signInUserName !== userData.name){
        alert("incorrect username, please try again, or sign up a new account");
        return;
    };

    if (signInPassword !== "1234") {
        alert("Incorrect password, how the hell did you manage to forget it?");
        return;
    };

    //Logging in gogogogo
    document.getElementById("main").style.display = "none";
    document.getElementById("home").style.display = "block";

});






