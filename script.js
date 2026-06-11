import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";

import {
    getDatabase,
    ref,
    push,
    remove,
    update
  } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-database.js";


const firebaseConfig = {
  apiKey: "AIzaSyDpPlaK3nI4H-sTdRpb1uXbI8oU-f7SmJY",
  authDomain: "todo-backend-a13d3.firebaseapp.com",
  projectId: "todo-backend-a13d3",
  storageBucket: "todo-backend-a13d3.firebasestorage.app",
  messagingSenderId: "383062077866",
  appId: "1:383062077866:web:6a86f0daa66641e06a3bd3",
  databaseURL: "https://todo-backend-a13d3-default-rtdb.firebaseio.com/"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

console.log("Firebase 연결 성공");

const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

addBtn.addEventListener("click", function () {
    console.log("추가 버튼 클릭됨");
    addTodo();
  });

todoInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTodo();
  }
});

async function addTodo() {
  const todoText = todoInput.value.trim();

  console.log("입력한 값:", todoText);

  if (todoText === "") {
    alert("할 일을 입력해주세요.");
    return;
  }
  let newTodoRef;

  try {
    console.log("Firebase 저장 시도");
  
    newTodoRef = await push(ref(db, "todos"), {
      text: todoText
    });
  
    console.log("Firebase 저장 완료");
  } catch (error) {
    console.error("Firebase 저장 실패:", error);
    return;
  }


  const li = document.createElement("li");
  li.className = "todo-item";
  li.dataset.id = newTodoRef.key;

  const span = document.createElement("span");
  span.className = "todo-text";
  span.textContent = todoText;



  const editBtn = document.createElement("button");
  editBtn.className = "edit-btn";
  editBtn.textContent = "수정";
  editBtn.addEventListener("click", async function () {
    const newText = prompt("수정할 내용을 입력하세요.", span.textContent);
  
    if (newText !== null && newText.trim() !== "") {
      const id = li.dataset.id;
  
      await update(ref(db, "todos/" + id), {
        text: newText.trim()
      });
  
      span.textContent = newText.trim();
    }
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "삭제";
  deleteBtn.addEventListener("click", async function () {
    const id = li.dataset.id;
  
    await remove(ref(db, "todos/" + id));
  
    li.remove();
  });

  li.appendChild(span);
  
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  todoList.appendChild(li);

  todoInput.value = "";
}