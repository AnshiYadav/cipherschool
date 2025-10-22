import { v4 as uuidv4 } from "uuid";

const KEY = "cipherstudio_projects_v1";

export function loadAllProjects() {
  const raw = localStorage.getItem(KEY);
  try {
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveProject(project) {
  const all = loadAllProjects();
  const id = project.id || uuidv4();
  all[id] = { ...project, id };
  localStorage.setItem(KEY, JSON.stringify(all));
  return id;
}

export function deleteProject(id) {
  const all = loadAllProjects();
  delete all[id];
  localStorage.setItem(KEY, JSON.stringify(all));
}

export function loadProject(id) {
  const all = loadAllProjects();
  return all[id] || null;
}
