"use client";

export function registerUser({ name, email, password }) {
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  const userExists = users.some((u) => u.email === email);
  if (userExists) {
    throw new Error("El correo ya está registrado");
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));
}

export function loginUser({ email, password }) {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) {
    throw new Error("Credenciales incorrectas");
  }

  localStorage.setItem("sessionUser", JSON.stringify(user));
  return user;
}

export function getSessionUser() {
  return JSON.parse(localStorage.getItem("sessionUser") || "null");
}

export function logoutUser() {
  localStorage.removeItem("sessionUser");
}
