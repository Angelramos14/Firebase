// 🔹 Importaciones Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 🔹 Configuración de tu proyecto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBO-CM7U7WTLR0x-VR-DIjEqy25ssGEGfs",
  authDomain: "prueba1-b131a.firebaseapp.com",
  projectId: "prueba1-b131a",
  storageBucket: "prueba1-b131a.firebasestorage.app",
  messagingSenderId: "1063259238758",
  appId: "1:1063259238758:web:69ad2940485d84d360d8a7"
};

// 🔹 Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 🔹 Referencia a la colección
const clientesRef = collection(db, "Clientes");

// 🔹 Guardar cliente
window.guardarCliente = async function () {
  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const edad = parseInt(document.getElementById("edad").value);

  if (!nombre || !correo || !edad) {
    alert("Por favor completa todos los campos");
    return;
  }

  try {
    await addDoc(clientesRef, {
      nombre: nombre,
      correo: correo,
      edad: edad,
      activo: true
    });

    alert("Cliente guardado correctamente");

    // Limpiar campos
    document.getElementById("nombre").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("edad").value = "";

    mostrarClientes();

  } catch (error) {
    console.error("Error al guardar:", error);
  }
};

// 🔹 Mostrar clientes
async function mostrarClientes() {
  const lista = document.getElementById("listaClientes");
  lista.innerHTML = "";

  try {
    const snapshot = await getDocs(clientesRef);

    snapshot.forEach((docItem) => {
      const datos = docItem.data();

      const li = document.createElement("li");
      li.textContent = `${datos.nombre} - ${datos.correo} - ${datos.edad} años`;

      // 🔹 Eliminar al hacer clic
      li.onclick = async () => {
        await deleteDoc(doc(db, "Clientes", docItem.id));
        mostrarClientes();
      };

      lista.appendChild(li);
    });

  } catch (error) {
    console.error("Error al mostrar clientes:", error);
  }
}

// 🔹 Cargar clientes al iniciar
mostrarClientes();
