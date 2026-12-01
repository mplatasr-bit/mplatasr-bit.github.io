/* INTERACTION 1: Welcome message when website loads */

function welcomeMessage() {

    let welcome = document.getElementById("welcome");

    let currentHour = new Date().getHours();

    if (currentHour < 12) {
        welcome.innerHTML = "Good Morning, Photographer!";
    }

    else if (currentHour < 18) {
        welcome.innerHTML = "Hello there, Photographer!";
    }

    else {
        welcome.innerHTML = "Good Evening, Photographer!";
    }

}

/* INTERACTION 2: Photography style quiz */

let questionNumber = 1;
let storyteller = 0;
let visualArtist = 0;
let observer = 0;
let experimentalist = 0;

function showQuestion() {

    let question = document.getElementById("question");
    let answer1 = document.getElementById("answer1");
    let answer2 = document.getElementById("answer2");
    let answer3 = document.getElementById("answer3");
    let answer4 = document.getElementById("answer4");

    if (questionNumber == 1) {

        question.innerHTML = "Do you like to show movement in your photos?";
        answer1.innerHTML = "Yes, I love capturing action and motion.";
        answer2.innerHTML = "Sometimes, I enjoy both movement and stillness.";
        answer3.innerHTML = "No, I prefer calm and still photographs.";

        answer4.style.display = "none";

    }

    else if (questionNumber == 2) {

        question.innerHTML = "Do you want to tell a story with your images?";
        answer1.innerHTML = "Yes, I want my photographs to communicate something.";
        answer2.innerHTML = "I like capturing moments without planning a story.";
        answer3.innerHTML = "I prefer focusing on the visual appearance.";

        answer4.style.display = "none";

    }

    else if (questionNumber == 3) {

        question.innerHTML = "Do you like compositions or are you more of a rule breaker?";

        answer1.innerHTML = "I enjoy carefully planning my compositions.";
        answer2.innerHTML = "I like experimenting and breaking photography rules.";
        answer3.innerHTML = "I enjoy a mixture of both.";
        answer4.style.display = "none";

    }

    else if (questionNumber == 4) {

        question.innerHTML = "What do you notice first when looking at something you want to photograph?";
        answer1.innerHTML = "The lighting and shadows.";
        answer2.innerHTML = "The colors and overall atmosphere.";
        answer3.innerHTML = "The small details and textures.";
        answer4.innerHTML = "The people, emotions, or activity.";
        answer4.style.display = "block";
    }

}


/* Record the answers */

function selectAnswer(choice) {

    if (questionNumber == 1) {

        if (choice == 1) {
            experimentalist++;
        }

        else if (choice == 2) {
            storyteller++;
        }

        else {
            observer++;
        }

    }

    else if (questionNumber == 2) {

        if (choice == 1) {
            storyteller++;
        }

        else if (choice == 2) {
            observer++;
        }

        else {
            visualArtist++;
        }

    }

    else if (questionNumber == 3) {

        if (choice == 1) {
            visualArtist++;
        }

        else if (choice == 2) {
            experimentalist++;
        }

        else {
            storyteller++;
        }

    }

    else if (questionNumber == 4) {

        if (choice == 1 || choice == 2) {
            visualArtist++;
        }

        else if (choice == 3) {
            observer++;
        }

        else {
            storyteller++;
        }

    }

    questionNumber = questionNumber + 1;

    if (questionNumber <= 4) {

        showQuestion();

    }

    else {

        document.getElementById("question").innerHTML = "You've completed the quiz!";

        document.getElementById("answers").style.display = "none";

        document.getElementById("showResult").style.display = "inline-block";

    }

}

/* INTERACTION 3: Display photography style result */

function showPhotographyStyle() {

    let result = document.getElementById("result");

    let highestScore = Math.max(storyteller, visualArtist, observer, experimentalist);

    if (highestScore == storyteller) {

        result.innerHTML = "<h3>The Storyteller</h3><p>You love capturing emotions, movement and meaningful moments. Your photographs tell stories and connect with people.</p>";

    }

    else if (highestScore == visualArtist) {

        result.innerHTML = "<h3>The Visual Artist</h3><p>You enjoy composition, lighting, colors and creating visually interesting photographs.</p>";

    }

    else if (highestScore == observer) {

        result.innerHTML = "<h3>The Observer</h3><p>You notice the little things. Details, textures and quiet moments make your photography special.</p>";

    }

    else {

        result.innerHTML = "<h3>The Experimentalist</h3><p>You enjoy trying new angles, capturing movement and breaking traditional photography rules.</p>";

    }

}

/* INTERACTION 4: Generate a random photography challenge */

function generateChallenge() {

    const challenges = [

        "Photograph something using only natural light.",

        "Find an interesting shadow and capture it.",

        "Take a photograph from an unusual angle.",

        "Capture something that represents happiness.",

        "Find three interesting textures around you.",

        "Photograph a reflection.",

        "Try using the rule of thirds in your next photograph.",

        "Capture movement in an unexpected way.",

        "Photograph something ordinary and make it look interesting.",

        "Take a photograph that tells a story without using words."

    ];

    let randomChallenge = Math.floor(Math.random() * challenges.length);

    let challengeResult = document.getElementById("challengeResult");

    let completedMessage = document.getElementById("completedMessage");

    let complete = document.getElementById("complete");

    challengeResult.innerHTML = challenges[randomChallenge];

    completedMessage.innerHTML = "";

    complete.disabled = false;

    complete.style.opacity = "1";

}

/* INTERACTION 5: Mark challenge as completed */

function completeChallenge() {

    let challengeResult = document.getElementById("challengeResult");

    let completedMessage = document.getElementById("completedMessage");

    let complete = document.getElementById("complete");


    if (challengeResult.innerHTML == "Your next creative challenge will appear here.") {

        completedMessage.innerHTML = "Generate a challenge first!";

    }

    else {

        completedMessage.innerHTML = "Amazing! Challenge completed. Keep creating!";

        complete.disabled = true;

        complete.style.opacity = "0.5";

    }

}

/* EVENT LISTENERS */

/* Website load event */

window.addEventListener("load", welcomeMessage);

/* Quiz answer events */

document.getElementById("answer1").addEventListener("click", function() {
    selectAnswer(1);
});

document.getElementById("answer2").addEventListener("click", function() {
    selectAnswer(2);
});

document.getElementById("answer3").addEventListener("click", function() {
    selectAnswer(3);
});

document.getElementById("answer4").addEventListener("click", function() {
    selectAnswer(4);
});

/* Display result event */

document.getElementById("showResult").addEventListener("click", showPhotographyStyle);

/* Generate challenge event */

document.getElementById("generate").addEventListener("click", generateChallenge);

/* Complete challenge event */

document.getElementById("complete").addEventListener("click", completeChallenge);

/* Show the first quiz question */

showQuestion();