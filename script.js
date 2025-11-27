const todoInput = document.getElementById("title");
const selectOptions = document.getElementById("category");
const messageTextareat = document.getElementById("description");
const button = document.getElementById("submit-btn")
const addElement = document.getElementById("list")
const buttonDelete = document.getElementsByClassName("btn-danger")
const buttonAffiche = document.getElementsByClassName("btn-secondary")
const buttonModifi= document.getElementsByClassName("btn-warning")

let listes = [];
let identifiant = 1;


function sauvegarde() {
    localStorage.setItem("listes", JSON.stringify(listes));
}

function charge() {
    const listesSaves = localStorage.getItem("listes");

    if (!listesSaves) {
        return;
    }
    listes = JSON.parse(listesSaves)

    listes.forEach(function (liste) {
        if (todo.id >= identifiant) {
            identifiant = todo.id + 1;
        }
        console.log("identifiant", identifiant)
        afficherListes(liste)
    });
        
    };


function afficherListes(todo){
    
    let style = document.createElement("div");
    
    style.classList.add("todo")
    
    addElement.innerHTML += `<div class="todo" data-id="fjv0sl3houd2">
    <h3>${todoInput.value}</h3>
    <div class="meta">
    <span class="chip">${selectOptions.value}</span>
    <span>créé le 21/11/2025 16:58:46</span>
    </div>
    <div class="button-row">
    <button class="btn-secondary" data-act="show">Afficher</button>
    <button class="btn-warning" data-act="edit">Modifier</button>
    <button onclick="deleteTodo(${todo})" class="btn-danger" data-act="del">Supprimer</button>
    </div>
    </div>`
    
}

function ajouter() {
    const todoTitre = todoInput.value.trim();
    const options = selectOptions.value.trim();
    const todoMessage = messageTextareat.value.trim();
    
    const todo = {id: identifiant,  example: todoTitre, select: options, message:todoMessage}
    listes.push(todo)
    identifiant++;
    
    sauvegarde();
    afficherListes(todo);
    todoInput.value = ""
    messageTextareat.value = ""
    

      }

      
function deleteTodo(todo) {
    if(confirm("Voulez-vous le supprimé")) {
        this.remove();
        listes = listes.filter((liste) => liste.example != todo.example);
    sauvegarde();
}

};


button.addEventListener("click", Event => {
    Event.preventDefault()
    ajouter()
})



buttonAffiche.addEventListener("click", (e) => {
    
})

buttonDelete.addEventListener("click", function(todo) {
 deleteTodo()
});


charge()

