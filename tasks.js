
// Logique de Task Manager.
// Ces fonctions sont utilisées par le navigateur
// et testées par Node.js.

// Tâches affichées au démarrage
function defaultTasks() {
  return [
    { title: "Préparer le cours DevOps", done: true },
    { title: "Corriger les TP", done: false },
    { title: "Préparer la séance 2", done: false },
    { title: "Apprendre Git et GitHub", done: false }
  ];
}

// Ajouter une tâche
function addTask(tasks, title) {
  const clean = title.trim();

  if (clean === "") {
    return tasks;
  }

  tasks.push({ title: clean, done: false });
  return tasks;
}

// Inverser le statut d'une tâche
function toggleTask(tasks, index) {
  tasks[index].done = !tasks[index].done;
  return tasks;
}

// Supprimer une tâche
function removeTask(tasks, index) {
  tasks.splice(index, 1);
  return tasks;
}

// Rendre les fonctions disponibles pour Node.js
if (typeof module !== "undefined") {
  module.exports = {
    defaultTasks,
    addTask,
    toggleTask,
    removeTask
  };
}
