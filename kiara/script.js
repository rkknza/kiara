// Función para validar el login
function checkLogin() {
    const pass = document.getElementById("passInput").value;
    const loginScreen = document.getElementById("login-screen");
    const mainContent = document.getElementById("main-content");
    const errorMsg = document.getElementById("error-msg");
    const music = document.getElementById("bgMusic");

    if (pass === "110822") {
        // Ocultar login y mostrar contenido
        loginScreen.style.display = "none";
        mainContent.style.display = "flex";
        // Iniciar música
        music.play().catch(e => console.log("Música iniciada tras interacción"));
    } else {
        errorMsg.style.display = "block";
        // Pequeña vibración visual de error
        document.querySelector(".main-app").style.animation = "shake 0.3s";
        setTimeout(() => document.querySelector(".main-app").style.animation = "", 300);
    }
}

// El resto de tus funciones (next, choose, petKitty, etc.) se mantienen igual abajo...
let index = 0;
let lovePoints = 0;
const sections = document.querySelectorAll("section");
const bar = document.getElementById("bar");
const music = document.getElementById("bgMusic");

function next() {
    // Intentar reproducir música en cada clic hasta que el navegador lo permita
    music.play().catch(() => console.log("Música esperando interacción..."));

    if (index < sections.length - 1) {
        sections[index].classList.remove("active");
        index++;
        sections[index].classList.add("active");
        
        // Actualizar barra
        let progress = ((index + 1) / sections.length) * 100;
        bar.style.width = progress + "%";
    }
}

function choose(val) {
    const res = document.getElementById("choiceResult");
    res.innerText = val === 'amor' ? "¡El amor es nuestra magia! 💖" : "La paz es el hogar del corazón 🌷";
    res.style.opacity = "1";
}

function petKitty() {
    lovePoints += 10;
    document.getElementById("love-num").innerText = lovePoints;
    
    // Mini efecto visual
    const heart = document.createElement("div");
    heart.innerText = "💗";
    heart.style.cssText = `
        position: fixed; 
        bottom: 80px; 
        right: 30px; 
        animation: fly 1s ease-out forwards;
        z-index: 100;
    `;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
}

function finalYes() {
    // Saltar a la última sección directamente
    sections[index].classList.remove("active");
    document.getElementById("success").classList.add("active");
    bar.style.width = "100%";
    
    // Lluvia de celebración
    for(let i=0; i<30; i++) {
        setTimeout(spawnHeart, i * 150);
    }
}

function spawnHeart() {
    const h = document.createElement("div");
    h.innerText = "🌸";
    h.style.cssText = `
        position: fixed;
        top: -20px;
        left: ${Math.random() * 100}vw;
        font-size: ${Math.random() * 20 + 20}px;
        animation: rain ${Math.random() * 2 + 3}s linear forwards;
        z-index: 5;
    `;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 5000);
}

function shy() {
    alert("¡No te preocupes! Los nervios son parte de lo especial 🎀");
}

// Estilos extra para animaciones dinámicas
const styleSheet = document.createElement("style");
styleSheet.innerText = `
    @keyframes fly { to { transform: translateY(-80px); opacity: 0; } }
    @keyframes rain { to { transform: translateY(110vh) rotate(360deg); } }
`;
document.head.appendChild(styleSheet);
