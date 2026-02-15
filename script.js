// 🔥 Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 🔥 PASTE YOUR REAL FIREBASE CONFIG HERE
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBz9aEVX6ZJSl5hGaIOOXrMp_4DUk3cx0g",
  authDomain: "student-management-syste-95079.firebaseapp.com",
  projectId: "student-management-syste-95079",
  storageBucket: "student-management-syste-95079.firebasestorage.app",
  messagingSenderId: "695194137956",
  appId: "1:695194137956:web:bce1eb51b44ba04efeb671",
  measurementId: "G-9V8VY806S7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let editId = null;

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

// 🔥 Add / Update Student
form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const roll = document.getElementById("roll").value;
  const department = document.getElementById("department").value;

  if (editId === null) {
    // CREATE
    await addDoc(collection(db, "students"), {
      name,
      roll,
      department
    });
  } else {
    // UPDATE
    await updateDoc(doc(db, "students", editId), {
      name,
      roll,
      department
    });
    editId = null;
  }

  form.reset();
  displayStudents();
});

// 🔥 Display Students
async function displayStudents() {
  studentList.innerHTML = "";

  const querySnapshot = await getDocs(collection(db, "students"));

  querySnapshot.forEach((document) => {
    const data = document.data();

    studentList.innerHTML += `
      <tr>
        <td>${data.name}</td>
        <td>${data.roll}</td>
        <td>${data.department}</td>
        <td>
          <button onclick="editStudent('${document.id}', '${data.name}', '${data.roll}', '${data.department}')">Edit</button>
          <button onclick="deleteStudent('${document.id}')">Delete</button>
        </td>
      </tr>
    `;
  });
}

// 🔥 Edit Student
window.editStudent = function (id, name, roll, department) {
  document.getElementById("name").value = name;
  document.getElementById("roll").value = roll;
  document.getElementById("department").value = department;

  editId = id;
};

// 🔥 Delete Student
window.deleteStudent = async function (id) {
  await deleteDoc(doc(db, "students", id));
  displayStudents();
};

displayStudents();

