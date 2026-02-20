const formEl = document.querySelector(".form");
const inputEl = document.querySelector(".input");
const ulEl = document.querySelector(".list");

formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    toDoList();
});

function fillDates() {
    const today = new Date();
    const dayItems = document.querySelectorAll(".day-item");
    
    dayItems.forEach((dayItem, index) => {
        const date = new Date(today);
        date.setDate(today.getDate() + index);
        
        const dayNumber = dayItem.querySelector(".day-number");
        dayNumber.textContent = date.getDate();
        
        if (index === 0) {
            dayItem.classList.add("active");
        }
    });
}

fillDates();

let list = JSON.parse(localStorage.getItem("list")) || [];

list.forEach(task => {
    toDoList(task);
});

function toDoList(task){
    let newTask = inputEl.value;
    let isChecked = false;
    
    if(task){
        newTask = task.name;
        isChecked = task.checked;
    }
    
    if(!newTask) return;
    
    const liEl = document.createElement("li");
    liEl.innerText = newTask;
    
    if(isChecked){
        liEl.classList.add("checked");
    }
    
    ulEl.appendChild(liEl);
    inputEl.value = "";
    
    const checkEl = document.createElement("div");
    checkEl.innerHTML = `<i class="fa-solid fa-check"></i>`;
    liEl.appendChild(checkEl);
    
    const trashEl = document.createElement("div");
    trashEl.innerHTML = `<i class="fa-solid fa-trash"></i>`;
    liEl.appendChild(trashEl);
    
    checkEl.addEventListener("click", () => {
        liEl.classList.toggle("checked");
        updateLocalStorage();
    });
    
    trashEl.addEventListener("click", () => {
        liEl.remove();
        updateLocalStorage();
    });
    
    updateLocalStorage();
}

function updateLocalStorage(){
    const liEls = document.querySelectorAll("li");
    list = [];
    liEls.forEach(liEl => {
        list.push({
            name: liEl.innerText,
            checked: liEl.classList.contains("checked")
        });
    });
    localStorage.setItem("list", JSON.stringify(list));
}