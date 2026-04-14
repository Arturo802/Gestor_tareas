import { useState } from "react";
import { useLists } from "../hooks/useLists";
import { useTasks } from "../hooks/useTasks";
import { useReminders } from "../hooks/useReminders";

import ListItem from "../components/ListItem";
import TaskItem from "../components/TaskItem";
import EditTaskModal from "../components/EditTaskModal";
import LogoutButton from "../components/LogoutButton";
import ErrorMessage from "../components/ErrorMessage";
import ListCreator from "../components/ListCreator";
import TaskCreator from "../components/TaskCreator";
import ReminderPopup from "../components/ReminderPopup";

import "./Panel.styles.css";

export default function Panel() {
  const [error, setError] = useState("");

  // HOOKS REFACTORIZADOS
  const {
    lists,
    loadingLists,
    createList,
    deleteList,
  } = useLists(setError);

  const {
    tasks,
    loadingTasks,
    selectedList,
    loadTasks,
    createTask,
    toggleComplete,
    changePriority,
    deleteTask,
    editTask,
  } = useTasks(setError);

  const {
    reminders,
    markAsSent,
  } = useReminders(setError);

  const [editingTask, setEditingTask] = useState(null);

  return (
    <>
      <LogoutButton />

      <ErrorMessage message={error} />

      <div className="panel-container">

        {/* LISTAS */}
        <div className="lists-section">
          <h3>Listas</h3>

          <ListCreator onCreate={createList} />

          {loadingLists ? (
            <p>Cargando listas...</p>
          ) : (
            lists.map((l) => (
              <ListItem
                key={l._id}
                list={l}
                isActive={selectedList === l._id}
                onSelect={loadTasks}
                onDelete={deleteList}
              />
            ))
          )}
        </div>

        {/* TAREAS */}
        <div className="tasks-section">

          {selectedList ? (
            <>
              <h3>Tareas</h3>

              <TaskCreator onCreate={createTask} />

              {loadingTasks ? (
                <p>Cargando tareas...</p>
              ) : (
                tasks.map((t) => (
                  <TaskItem
                    key={t._id}
                    task={t}
                    onToggleComplete={toggleComplete}
                    onChangePriority={changePriority}
                    onDelete={deleteTask}
                    onEdit={() => setEditingTask(t)}
                  />
                ))
              )}
            </>
          ) : (
            <p>Selecciona una lista</p>
          )}
        </div>

        {/* RECORDATORIOS */}
        <ReminderPopup reminders={reminders} onMark={markAsSent} />

        {/* MODAL DE EDICIÓN */}
        {editingTask && (
          <EditTaskModal
            task={editingTask}
            onClose={() => setEditingTask(null)}
            onSave={(data) => {
              editTask(editingTask._id, data);
              setEditingTask(null);
            }}
          />
        )}
      </div>
    </>
  );
}
