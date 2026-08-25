const book = document.querySelector(".book");
const bookCover = document.querySelector(".book-cover");
const bookPages = document.querySelector(".book-pages");
const pages = document.querySelectorAll(".page-content");

let currentPageIndex = 0;

// Abre a capa ao clicar nela
bookCover.addEventListener("click", () => {
    book.classList.add("open");
});

// Evita fechar o livro ao clicar dentro das páginas
bookPages.addEventListener("click", (event) => {
    event.stopPropagation();
});

// Atualiza a visibilidade das páginas
function updatePages() {
    pages.forEach((page, index) => {
        if (index === currentPageIndex) {
            page.classList.add("show");
            page.classList.remove("hide");
        } else {
            page.classList.remove("show");
            page.classList.add("hide");
        }
    });
}

// Botões de Avançar
document.querySelectorAll(".next-page").forEach((button) => {
    button.addEventListener("click", (e) => {
        e.stopPropagation();
        if (currentPageIndex < pages.length - 1) {
            currentPageIndex++;
            updatePages();
        }
    });
});

// Botões de Voltar
document.querySelectorAll(".prev-page").forEach((button) => {
    button.addEventListener("click", (e) => {
        e.stopPropagation();
        if (currentPageIndex > 0) {
            currentPageIndex--;
            updatePages();
        }
    });
});

// Inicializa mostrando a primeira página
updatePages();