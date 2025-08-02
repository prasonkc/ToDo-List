document.addEventListener("DOMContentLoaded", () => {
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key.startsWith("task-")) continue;

    const task = localStorage.getItem(key);

    const li = document.createElement("li");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.className = "check";
    const label = document.createElement("label");
    label.textContent = task;

    input.addEventListener("change", () => {
      label.style.textDecoration = input.checked ? "line-through" : "none";
    });

    li.appendChild(input);
    li.appendChild(label);
    document.querySelector(".task").appendChild(li);
  }
});

let counter = localStorage.getItem("counter") || 0;

const btn = document.getElementsByClassName("btn")[0];
btn.addEventListener("click", () => {
  counter++;
  localStorage.setItem("counter", counter);

  const task = prompt("Enter a new task:");
  if (!task) return;

  localStorage.setItem(`task-${counter}`, task);

  const li = document.createElement("li");
  const input = document.createElement("input");
  input.type = "checkbox";
  input.className = "check";
  const label = document.createElement("label");
  label.textContent = task;

  input.addEventListener("change", () => {
    label.style.textDecoration = input.checked ? "line-through" : "none";
  });

  li.appendChild(input);
  li.appendChild(label);
  document.querySelector(".task").appendChild(li);
});

const clearBtn = document.querySelector(".clear");
clearBtn.addEventListener("click", () => { 
  if (confirm("Are you sure you want to clear all tasks?")) {
    localStorage.clear();
    document.querySelector(".task").innerHTML = ""; 
    counter = 0; 
  }
});
