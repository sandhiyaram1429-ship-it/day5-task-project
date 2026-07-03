function login(){

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;

    if(name=="" || email==""){
        alert("Enter Name and Email");
    }
    else{
        window.location.href="quiz.html";
    }
}

function submitQuiz(){
    window.location.href="score.html";
}

function home(){
    window.location.href="index.html";
}