
function showInfo(text) {
    document.getElementById("information").innerHTML = text;
}


document.getElementById("quizForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let score = 0;

    let answer1 = document.querySelector('input[name="q1"]:checked');
    let answer2 = document.querySelector('input[name="q2"]:checked');
    let answer3 = document.querySelector('input[name="q3"]:checked');

    if (answer1 && answer1.value == "a") {
        score++;
    }

    if (answer2 && answer2.value == "b") {
        score++;
    }

    if (answer3 && answer3.value == "c") {
        score++;
    }

    document.getElementById("result").innerHTML =
        "Your Score is: " + score + " out of 3";
});


document.getElementById("feedbackForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let feedback = document.getElementById("feedback").value;

    if (name == "" || feedback == "") {
        document.getElementById("message").innerHTML =
            "Please fill all the fields.";
    }
    else {
        document.getElementById("message").innerHTML =
            "Thank you " + name + "! Your feedback has been submitted.";

        document.getElementById("feedbackForm").reset();
    }

});
