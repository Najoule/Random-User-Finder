const findUserBtn = document.getElementById("find-user-btn");

const userPicture = document.getElementById("user-picture");

const userName = document.getElementById("user-name");

const userEmail = document.getElementById("user-email");

const userCountry = document.getElementById("user-country");


findUserBtn.addEventListener("click", async function() {

    userName.textContent = "Loading user...";

    try {

        const response = await fetch("https://randomuser.me/api/");

        if (!response.ok) {
            throw new Error("Unable to retrieve user.");
        }

        const data = await response.json();

        const user = data.results[0];

        const firstName = user.name.first;
        const lastName = user.name.last;

        const email = user.email;
        const country = user.location.country;

        userName.textContent = `${firstName} ${lastName}`;
        userEmail.textContent = email;
        userCountry.textContent = country;
        userPicture.src = user.picture.large;

    } catch (error) {

        userName.textContent = "Something went wrong!";
        console.log("Error:", error.message);

    }

});