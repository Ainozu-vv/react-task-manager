import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./Components/NavBar";
import { TaskProvider } from "./Contexts/TaskContext";
import { ProjectProvider } from "./Contexts/ProjectContext";
import TaskList from "./Components/Tasks/TaskList";
import NewTaskForm from "./Components/Tasks/NewTaskForm";
import EditTaskForm from "./Components/Tasks/EditTaskForm";
import TaskDetail from "./Components/Tasks/TaskDetail";
import ProjectList from "./Components/Projects/ProjectList";
import NewProjectForm from "./Components/Projects/NewProjectForm";
import Dashboard from "./Components/Dashboard/Dashboard";
import "./App.css";

function App() {
  return (
    <TaskProvider>
      <ProjectProvider>
        <Router>
          <NavBar />
          <main className="pt-[40px] max-w-7xl mx-auto px-4">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/tasks" element={<TaskList />} />
              <Route path="/task/:id" element={<TaskDetail />} />
              <Route path="/task/:id/edit" element={<EditTaskForm />} />
              <Route path="/new-task" element={<NewTaskForm />} />
              <Route path="/projects" element={<ProjectList />} />
              <Route path="/new-project" element={<NewProjectForm />} />
            </Routes>
          </main>
        </Router>
      </ProjectProvider>
    </TaskProvider>
  );
}

export default App;
