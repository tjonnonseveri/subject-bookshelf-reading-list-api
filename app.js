const BookGallery = document.querySelector("#book-gallery");
const BtnLoad = document.querySelector(".btn");

async function CreateBook() {
	const response = await fetch("http://10.69.4.8:3000/v1/books?apiKey=123");
	const data = await response.json();
	console.log(data);
	const div1 = document.createElement("div");

	const img = document.createElement("img");
	const div2 = document.createElement("div");

	const div3 = document.createElement("div");
	const h3 = document.createElement("h3");
	const h5 = document.createElement("h5");
	const h6 = document.createElement("h6");

	const div4 = document.createElement("div");
	const label = document.createElement("label");
	const progress = document.createElement("progress");

	BookGallery.appendChild(div1);

	div1.appendChild(img);
	div1.appendChild(div2);

	div2.appendChild(div3);
	div2.appendChild(div4);

	div3.appendChild(h3);
	div3.appendChild(h5);
	div3.appendChild(h6);

	div4.appendChild(label);
	div4.appendChild(progress);

	div1.classList.add("book-card");
	div2.classList.add("book-card-content");
	h6.classList.add("book-card-chip");

	for (let i = 1; i < data.length; i++) {
		img.src = data[i].cover;
		h3.textContent = data[i].name;
		h5.textContent = data[i].author;
		h6.textContent = data[i].genre;
		progress.value = data[i].progress;
	}
}

document.addEventListener("DOMContentLoaded", () => {
	CreateBook();
});
