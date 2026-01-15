// Selectarea elementelor din DOM
const btnRefresh = document.getElementById('refresh-fox');
const foxImg = document.getElementById('fox-display');
const dataLink = document.getElementById('data-link');
const dataStatus = document.getElementById('data-status');

/**
 * Funcție asincronă pentru preluarea unei imagini cu vulpe
 */
async function fetchFoxData() {
    // LOG 1: Inițiere proces
    console.log("Căutare începută...");
    dataStatus.innerText = "Se încarcă...";
    dataStatus.style.color = "#d2691e";

    try {
        const response = await fetch('https://randomfox.ca/floof/');
        
        if (!response.ok) {
            throw new Error(`Eroare HTTP! Status: ${response.status}`);
        }

        const data = await response.json();

        // Actualizare Imagine + Animație
        foxImg.classList.remove('fade-in'); // Resetăm animația
        void foxImg.offsetWidth;            // Trigger pentru reflow (restart animație)
        foxImg.src = data.image;
        foxImg.classList.add('fade-in');

        // Actualizare Tabel
        dataLink.innerText = data.image;
        dataStatus.innerText = "Succes (200 OK)";
        dataStatus.style.color = "#27ae60";

        // LOG 2: Finalizare cu succes
        console.log("Date inserate în tabel", data);

    } catch (error) {
        // LOG 3: Gestionare eroare
        console.error("Eroare detectată:", error.message);
        dataStatus.innerText = "Eroare la preluare";
        dataStatus.style.color = "#c0392b";
        alert("Ups! Nu am putut aduce o vulpiță: " + error.message);
    }
}

// Eveniment pentru buton
btnRefresh.addEventListener('click', fetchFoxData);

// Apelăm funcția la încărcarea paginii pentru a nu avea un dashboard gol
window.addEventListener('DOMContentLoaded', fetchFoxData);