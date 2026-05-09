
```javascript
function showMessage(){
    alert("Explore available internships and jobs!");
}

function validateLogin(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username === "" || password === ""){
        alert("Please fill all fields");
        return false;
    }

    alert("Login Successful");
    return true;
}

function submitApplication(){
    alert("Application Submitted Successfully!");
    return true;
}
function postJob(){
    alert("New Job Posted Successfully!");
}

function viewApplications(){
    alert("Showing Student Applications");
}

function manageJobs(){
    alert("Manage Existing Jobs Here");
}
    function searchJobs(){

    let input =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    let jobs =
        document.getElementsByClassName("searchable");

    for(let i = 0; i < jobs.length; i++){

        let text =
            jobs[i].innerText.toLowerCase();

        if(text.includes(input)){
            jobs[i].style.display = "block";
        }

        else{
            jobs[i].style.display = "none";
        }
    }
}