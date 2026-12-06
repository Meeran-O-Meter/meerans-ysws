//Redirecting za user the sign in/up section that they literally would've reached if they scrolled, like 1cm.
document.getElementById("lockButton").addEventListener("click", () => {
    document.getElementById("authSection").scrollIntoView(
        {behavior: "smooth"}
    )
});

let isLoggedIn = localStorage.getItem("isLoggedIn");
LoggedIn()

//Keeping the user logged in
function LoggedIn(){
    if (isLoggedIn === "true"){
        document.getElementById("main").style.display = "none";
        document.getElementById("home").style.display = "block";
    };
    if (isLoggedIn === "false"){
        document.getElementById("main").style.display = "block";
        document.getElementById("home").style.display = "none";
    };
}



// Sign up logic gogogogo
const signUpForm = document.getElementById("signUpForm");
let alertText = document.getElementById("alertText");
alertText.textContent = "";

signUpForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alertText.textContent = "";

    //Grabbing za user dataaaaa
    const userName = document.getElementById("signUpName").value.trim();
    const password = document.getElementById("signUpPassword").value.trim();
    const confirmPassword = document.getElementById("signUpPasswordConfirm").value.trim();

    //Checking the password i'm so hyped rn, this so fun
    //userName is empty
    if (userName.trim() === "") {
        alertText.textContent = "Nuh uh, you can't be incognito! Enter your legal name please :)";
        document.getElementById("alertText").scrollIntoView({behavior: "smooth"});
        return;
    }
    //Password isn't 1234
    if (password !== "1234"){
        alertText.textContent = "Not so lazy! At least read the instructions silly, only 1234 is accepted as your password.";
        document.getElementById("alertText").scrollIntoView({behavior: "smooth"});
        return;
    }
    //Passwod Confirmation
    if (password !== confirmPassword) {
        alertText.textContent = "Nope! Please check both passwords are identical!";
        document.getElementById("alertText").scrollIntoView({behavior: "smooth"});
        return;
    }

    //Storing the user data!
    const name = {name: userName, hours: 0};
    localStorage.setItem("userData", JSON.stringify(name));
    localStorage.setItem("isLoggedIn", "true");
    LoggedIn();
    window.location.reload();
});

//Now, sign in.
const signInForm = document.getElementById("signInForm");

signInForm.addEventListener("submit", (event) => {
    alertText.textContent = "";
    event.preventDefault();
    const signInUserName = document.getElementById("signInName").value.trim();
    const signInPassword = document.getElementById("signInPassword").value.trim();

    //Let's go gamb--I mean validate!
    const userData = JSON.parse(localStorage.getItem("userData"));
    if (!userData){
        alertText.textContent = "No user accounts found, please create a new one.";
        document.getElementById("alertText").scrollIntoView({behavior: "smooth"});
        return;
    }

    if (signInUserName !== userData.name){
        alertText.textContent = "incorrect username, please try again, or sign up a new account";
        document.getElementById("alertText").scrollIntoView({behavior: "smooth"});
        return;
    };

    if (signInPassword !== "1234") {
        alertText.textContent = "Incorrect password, how the hell did you manage to forget it?";
        document.getElementById("alertText").scrollIntoView({behavior: "smooth"});
        return;
    };

    //Logging in gogogogo
    alertText.textContent = "";
    localStorage.setItem("isLoggedIn", "true");
    LoggedIn();
    window.location.reload();

});


//Earn Button Logic sigh
const userData = localStorage.getItem("userData");
const parsedUserData = JSON.parse(userData);
const earnButton = document.getElementById("earnButton");

earnButton.addEventListener("click", (event) => {
    parsedUserData.hours += 1;
    localStorage.setItem("userData", JSON.stringify(parsedUserData));
    stats()
    animateEarn()
});

function animateEarn(){
    document.getElementById("plusOne").textContent = "+" + parsedUserData.hours
    document.getElementById("plusOne").style.display = "block";
    document.getElementById("plusOne").style.animation = "none";
    document.getElementById("plusOne").offsetHeight;
    document.getElementById("plusOne").style.animation = "fade 0.25s forwards"
}

//Updating stats
function stats(){
    document.getElementById("nameStat").textContent = parsedUserData.name;
    document.getElementById("hours").textContent = parsedUserData.hours;
    document.getElementById("hoursCounter").textContent = "Balance: " + parsedUserData.hours + "h";
}

stats()

document.getElementById("shopButton").addEventListener("click", (event) => {
    document.getElementById("shopSection").scrollIntoView({behavior:"smooth"});

})




