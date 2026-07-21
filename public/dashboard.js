if(!localStorage.getItem("email")){

    window.location.href="login.html";

}

loadTodos();

async function addTodo() {

    const title = document.getElementById("title").value;

    if(title===""){
        alert("Enter a Todo");
        return;
    }

    await fetch("http://localhost:3000/api/todos",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            title:title
        })

    });

    document.getElementById("title").value="";

    loadTodos();

}

async function loadTodos(){

    const response=await fetch("/api/todos");

    const todos=await response.json();

    const todoList=document.getElementById("todoList");

    todoList.innerHTML="";

    todos.forEach(todo=>{

        todoList.innerHTML += `
        <div class="todo-item">
            <span>${todo.title}</span>

            <button class="delete-btn" onclick="deleteTodo('${todo._id}')">
                Delete
            </button>
        </div>
        `;

    });

}

async function deleteTodo(id){

    await fetch("/api/todos/"+id,{

        method:"DELETE"

    });

    loadTodos();

}

function logout(){

    localStorage.clear();

    window.location.href="login.html";

}