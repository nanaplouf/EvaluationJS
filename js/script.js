// Déclare la liste de tâches (tableau vide)
let listeDeTaches = [];

// Sélectionne les éléments HTML nécessaires
const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');

// Fonction pour ajouter une tâche
function ajouterTache() {
    const nouvelleTache = taskInput.value; // Récupère la valeur de l'input
    if (nouvelleTache) { // Vérifie si l'input n'est pas vide
        listeDeTaches.push(nouvelleTache); // Ajoute la tâche au tableau
        afficherTaches(); // Met à jour l'affichage des tâches
        taskInput.value = ''; // Vide l'input après ajout
    }
}

// Fonction pour afficher les tâches
function afficherTaches() {
    taskList.innerHTML = ''; // Vide la liste HTML actuelle
    listeDeTaches.forEach((tache, index) => { // Parcourt chaque tâche dans le tableau
        const li = document.createElement('li'); // Crée un nouvel élément de liste
        li.textContent = tache; // Définit le texte de l'élément de liste
        const deleteButton = document.createElement('button'); // Crée un bouton "Supprimer"
        deleteButton.textContent = 'Supprimer'; // Texte du bouton
        deleteButton.addEventListener('click', () => supprimerTache(index)); // Ajoute l'action de suppression
        li.appendChild(deleteButton); // Ajoute le bouton à l'élément de liste
        taskList.appendChild(li); // Ajoute l'élément de liste à la liste HTML
    });
}

// Fonction pour supprimer une tâche
function supprimerTache(index) {
    listeDeTaches.splice(index, 1); // Supprime la tâche du tableau en fonction de son index
    afficherTaches(); // Met à jour l'affichage des tâches
}

// Ajoute un écouteur d'événement au bouton pour ajouter une tâche
addTaskButton.addEventListener('click', ajouterTache);
