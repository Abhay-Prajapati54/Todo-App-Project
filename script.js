let btn = document.querySelector(".btn");
let input = document.querySelector(".input-field");
let task = document.querySelector(".list-item");
btn.addEventListener("click", () => {

    if (input.value === "") {
        alert("please add your task first")
    } else {
        let listEle = document.createElement("li");
        listEle.textContent = input.value
        task.appendChild(listEle); 

        let spanEle = document.createElement("span");
        spanEle.textContent = "\u00d7" 
        listEle.appendChild(spanEle);
    }
    input.value = "";
    saveEle();
})
task.addEventListener("click", (e) => {
    if (e.target.tagName == "LI") {
        e.target.classList.toggle("checked")
        saveEle();
    }else if(e.target.tagName == "SPAN"){
        e.target.parentElement.remove();
        saveEle();
    }
})

function saveEle(){
    localStorage.setItem("Task",task.innerHTML)
}
function getEle(){
    task.innerHTML = localStorage.getItem("Task");
}

getEle();
