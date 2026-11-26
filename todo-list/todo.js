const todoForm = document.getElementById('todoForm')
const todoInput = document.getElementById('todoInput')
const todoList = document.getElementById('todoList')
const submit = document.getElementById('addBtn')

let update = null
todoForm.addEventListener("submit", function (event) {
    event.preventDefault()
    const value = todoInput.value.trim()
    if (value === "") return
    if (update) {
        const edit=document.getElementById(update)
        edit.children[0].children[0].innerHTML =value
        submit.innerHTML = "add";
        update=null
        
    } else {
        const id = String(Date.now())
        todoList.innerHTML +=
            ` <li id="${id}">
        <div class="actions">
        <span>${value}</span>
            <button class="edit-btn" onclick ="checking(${id})" >Edit</button>
            <button class="delete-btn" onclick ="del(${id})" >Delete</button>
        </div>
    </li>`
        
    }
todoInput.value = ""
})

function checking(id) {
    const todo = document.getElementById(id)
    const value = todo.children[0].children[0].innerHTML
    todoInput.value = value
    update = id
    submit.innerHTML = "update"
}

function del(id) {
    const todo = document.getElementById(id)
    todo.remove()
}