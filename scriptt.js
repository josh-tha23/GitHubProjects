let input=document.getElementById("inputBox");
let task=document.getElementById("tasks");
let btn=document.getElementById("add");
input.addEventListener("keydown",function(e){
    if (e.key=="Enter"){
        addTask();
    }
});
function addTask(){
    if (input.value==""){
        alert("Please enter a task");
        return;
    }
    let li=document.createElement("li");
    let span=document.createElement("span");
    li.innerHTML=input.value;
    span.innerHTML="\u00d7";
    span.classList.add("close");
    li.appendChild(span);
    task.appendChild(li);
    input.value="";
    saveTasks();
}
task.addEventListener("click",function(e){
    if (e.target.tagName=="LI"){
        e.target.classList.toggle("strike");
        saveTasks();
    }
    else if (e.target.tagName=="SPAN"){
        e.target.parentElement.remove();
        saveTasks();
    }
});
function saveTasks(){
    localStorage.setItem("tasks",task.innerHTML);
}
function showTasks(){
    task.innerHTML=localStorage.getItem("tasks");
}
showTasks();
