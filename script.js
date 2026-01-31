// task 1 change the text 
//select the text

let heading= document.getElementById("heading");
//change the text 
heading.innerText="Welcome to JavaScript DOM";


// Task 2: Change Paragraph Text on Button Click

let para = document.getElementById("para");
function changeParaText(){
    para.innerText="Paragraph text changed!";
}


//Task 3: Change Background Color on Button Click

function ChangePageBackground(){
document.body.style.backgroundColor="lightBlue";
}



//Task 4: Show Alert Message on Button Click

function ShowAlert(){
    alert("DOM is Working");
}


// Task 5: Update Text Using Input Field

let inputField=document.getElementById("InputField");
let tsk5para=document.getElementById("tsk5para");

function UpdateText(){
    tsk5para.innerText=inputField.value;
    inputField.value="";
    
}


