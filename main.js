const API_KEY = "55483797-7bf23ed8b2a2ba9e2eb875cf6",
    imageList = document.querySelector(".image-list"),
    loadButton = document.querySelector(".load-button");
let currentPage = 0;
const storagePage = localStorage.getItem("currentPage");
if(storagePage !== null) {
    currentPage = Number(storagePage);
    for(let i = 1; i <= currentPage; i++) {
        fetchImages(i);
    }
}
function fetchImages(page) {
    fetch(`https://pixabay.com/api/?key=${API_KEY}&editors_choice=true&page=${page}&per_page=9`)
    .then(response => {
        if (!response.ok) {
                throw new Error(response.status);
            }
            return response.json();
    })
    .then(data => renderImages(data))
    .catch(error => imageList.innerHTML = `<li>${error}</li>`);
}
function renderImages(data) {
    data.hits.forEach(element => {
        let sizeClass = "image-tall";
        if (element.imageWidth > element.imageHeight) {
            sizeClass = "image-wide";
        }
        const item = `<li class="image-item"><img src="${element.largeImageURL}" alt="${element.tags}" class="${sizeClass}"></li>`;
        imageList.insertAdjacentHTML("beforeend", item)
    });
}
loadButton.addEventListener("click", () => {
    renewPage();
    fetchImages(currentPage);
});
function renewPage() {
    currentPage++;
    localStorage.setItem("currentPage", currentPage);
}