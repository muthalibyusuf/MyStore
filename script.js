const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu");

hamburger.addEventListener("click", () =>{
	menu.classList.toggle("active");
});

// SLIDER

const sliderImage = document.querySelector(".slider-image");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

const images = [
	"image/img1.png",
	"image/img2.png",
	"image/img3.png"
];

let index =0;

nextBtn.addEventListener("click", () =>{

	index++;

	if(index >=images.length){
		index = 0;
	}

	sliderImage.src = images[index];

});

prevBtn.addEventListener("click", () => {
	index--;

	if (index < 0) {
		index = images.length -1;
	}
	sliderImage.src = images[index];
});

// SLiding Otomatis 3 detik

setInterval(() => {
	index++;

	if (index >= images.length) {
		index = 0;
	}

	sliderImage.src = images[index];

	}, 3000);

// JAVA SCRIPT MODAL

const modal =document.querySelector(".modal");
const buyBtns = document.querySelectorAll(".buy-btn");
const closebtn = document.querySelector(".close-btn");
const modalImage = document.querySelector(".modal-image");
const modalTitle = document.querySelector(".modal-title");
const modalDesc = document.querySelector(".modal-desc");

// open modal

buyBtns.forEach((btn) =>{
	btn.addEventListener("click", () => {

		const card = btn.parentElement;
		const title = card.dataset.title;
		const image = card.dataset.image;
		const desc = card.dataset.desc;

		modalTitle.textContent = title;
		modalImage.src = image;
		modalDesc.textContent = desc;

		modal.classList.add("active");
	});
});

// Close Modal

closebtn.addEventListener("click", () => {
	modal.classList.remove("active");
});

// Close Modal Saat Close Background

modal.addEventListener("click", (e) => {
	if (e.target === modal) {
		modal.classList.remove("active");
	}
});

// FAQ AQQORDION

const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
	const question = item.querySelector(".faq-question");

	question.addEventListener("click", () =>{
		item.classList.toggle("active");
	});
});

// TESTIMONIAL DATA
const testimonials = [
{
	name: "Andi Saputra",
	image:"image/user1.png",
	text:"Tasnya Sangat Premium dan Nyaman dipakai."
},
{
	name: "Salsa Putri",
	image:"image/user2.png",
	text:"Desain Modern dan Kualitas Sangat Bagus."
},
{
	name: "Rizky Pratami",
	image:"image/user3.png",
	text:"Pengiriman Cepat dan Product Sesuai Gambar."
}

];

// ELEMENT

const testimonialImg = document.querySelector(".testimonial-img");
const testimonialName = document.querySelector(".testimonial-card h3");
const testimonialText = document.querySelector(".testimonial-text");

// INDEX

let testimonialIndex = 0;

// FUNCTION

function showTestimonial(){
	testimonialImg.src = testimonials[testimonialIndex].image;
	testimonialName.textContent = testimonials[testimonialIndex].name;
	testimonialText.textContent = testimonials[testimonialIndex].text;
}

// AUTO PLAY
setInterval(() =>{
	testimonialIndex++;

	if (testimonialIndex >= testimonials.length) {
		testimonialIndex = 0;
	}

	showTestimonial();
},3000);


// DARK MODE

const themeToggle = document.querySelector(".theme-toggle");

// CEK SAAT HALAMAN TERBIKA
if (localStorage.getItem("theme") === "light") {
	document.body.classList.add("light-mode");
	themeToggle.textContent="☀️";
}

// CLICK
themeToggle.addEventListener("click", () =>{
	document.body.classList.toggle("light-mode");

// SIMPAN


// ICON
	if (document.body.classList.contains("light-mode")) {

		localStorage.setItem(
			"theme",
			"light"
		);

		themeToggle.textContent ="☀️";

	}else{
		localStorage.setItem(
			"theme",
			"darK"
		);
		themeToggle.textContent ="🌙"
	}


});


// Search
const searchInput = document.querySelector("#searchInput");
const cards = document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup",() =>{
	const keyword = searchInput.value.trim().toLowerCase();

	console.log(keyword);

	cards.forEach((card)=>{
		const title = card.dataset.title.toLowerCase();

		if (title.includes(keyword)) {
			card.style.display="";
		}else{
			card.style.display="none";
		}
	});
});


// CART

const buyButtons =
document.querySelectorAll(".buy-btn");

const cartCount =
document.querySelector(".cart-count");

const cartIcon =
document.querySelector(".cart");

const cartPanel =
document.querySelector(".cart-panel");

const cartItems =
document.querySelector(".cart-items");

const totalPrice =
document.querySelector(".total-price");

let totalCart = 0;
let total = 0;



// buka / tutup panel cart
cartIcon.addEventListener("click",()=>{

    cartPanel.classList.toggle(
        "active"
    );

});

const toast = document.querySelector(".toast");

// tombol beli
buyButtons.forEach((button)=>{

button.addEventListener(
"click",()=>{

    const card =
    button.parentElement;

    const title =
    card.dataset.title;

    const price =
    parseInt(
        card.dataset.price
    );


    // tambah jumlah cart
    totalCart++;

    cartCount.textContent =
    totalCart;

    console.log(cartCount);
	console.log(totalCart);


    // buat item baru
    const item =
    document.createElement(
        "div"
    );

    item.classList.add(
        "cart-item"
    );

    item.innerHTML=`

    <div class="cart-info">

    <p>${title}</p>

    <span>
    Rp ${price.toLocaleString()}
    </span>

    </div>

    <button class="remove-btn">
     ❌
    </button>
    `;


    cartItems.appendChild(
        item
    );

    toast.textContent =`${title} ditambahkan ke keranjang`;

    toast.classList.add("active");

    setTimeout(() =>{
    	toast.classList.remove("active");
    },3000);

    const removeBtn = item.querySelector(".remove-btn");

    removeBtn.addEventListener("click", () =>{
    	item.remove();

    	// Saat item dihapus
    	cartData=cartData.filter(product =>product.title!==title);

    	saveCart();

    	totalCart--;

    	cartCount.textContent = totalCart;


    	total -= price;

    	if (total<0) {
    		total=0;
    	}

    	// hitung total
	    // total += price;

	    totalPrice.textContent=
	    total.toLocaleString();

    });

// Saat tombol beli diklik

	cartData.push({
		title:title,
		price:price
	});
	
	saveCart();

    // hitung total
    total += price;

    totalPrice.textContent=
    total.toLocaleString();

});

});

// Buat array penyimpanan
let cartData = JSON.parse(localStorage.getItem("cart"))||[];

// Buat function simpan
function saveCart(){
	localStorage.setItem("cart", JSON.stringify(cartData));
}

// Muat saat halaman dibuka

// Muat saat halaman dibuka

cartData.forEach((product)=>{

totalCart++;

cartCount.textContent=
totalCart;

const item=
document.createElement(
"div"
);

item.classList.add(
"cart-item"
);

item.innerHTML=`

<div class="cart-info">

<p>${product.title}</p>

<span>
Rp ${product.price.toLocaleString()}
</span>

</div>

<button class="remove-btn">
❌
</button>

`;

cartItems.appendChild(
item);


// tombol hapus
const removeBtn =
item.querySelector(
".remove-btn"
);

removeBtn.addEventListener(
"click",()=>{

item.remove();

totalCart--;

if(totalCart<0){

totalCart=0;

}

cartCount.textContent=
totalCart;


total -=
product.price;

if(total<0){

total=0;

}

totalPrice.textContent=
total.toLocaleString();


cartData =
cartData.filter(
p=>p.title!==product.title
);

saveCart();

});


// total
total += product.price;

totalPrice.textContent=
total.toLocaleString();

});

// Tambahkan icon hati di card
const favorites = document.querySelectorAll(".favorite");

let favoriteData = JSON.parse(localStorage.getItem("favorite"))||[];

favorites.forEach((heart) =>{
	heart.addEventListener("click",()=>{
		const card = heart.parentElement;
		const title = card.dataset.title;
		heart.classList.toggle("active");

		if (heart.classList.contains("active")) {
			heart.textContent ="❤️";

			favoriteData.push(title);
		}else{
			heart.textContent ="🤍";

			favoriteData = favoriteData.filter(item =>item!==title);
		}

		localStorage.setItem("favorite", JSON.stringify(favoriteData));
	});
});

// LOAD SAAT REFRESH

favorites.forEach((heart)=>{

const card= heart.parentElement;

const title= card.dataset.title;

if(favoriteData.includes(title)){

heart.classList.add("active");

heart.textContent ="❤️"; }

});


// Tambahkan tombol filter
const filterBtns = document.querySelectorAll(".filter-btn");

filterBtns.forEach((btn)=>{
	btn.addEventListener("click", ()=>{
		filterBtns.forEach(b=>b.classList.remove("active"));

		btn.classList.add("active");

		const category= btn.dataset.filter;

		cards.forEach((card)=>{
			if (category === "all" || card.dataset.category===category) {
				card.style.display="";
			}else{
				card.style.display="none";
			}
		});
	});
}); 

// 
const checkoutBtn =document.querySelector(".checkout-btn");
const checkoutModal = document.querySelector(".checkout-modal");
const checkoutForm = document.querySelector(".checkout-form");

checkoutBtn.addEventListener("click", ()=>{
	checkoutModal.classList.add("active");
});

checkoutForm.addEventListener("submit",(e)=>{
	 e.preventDefault();

	 alert("Pesanan berhasil dibuat ✅");

	 checkoutModal.classList.remove("active");

	 checkoutForm.reset();
});

checkoutModal.addEventListener("click", (e)=>{
	if(e.target===checkoutModal){
		checkoutModal.classList.remove("active");
		}
});

/*⭐ Rating System Produk*/
const ratings = document.querySelectorAll(".rating");

ratings.forEach((rating)=>{
	const stars=rating.querySelectorAll("span");

	stars.forEach((star)=>{
		star.addEventListener("click",()=>{
			const value = star.dataset.rate;

			stars.forEach((s)=>{
				if (s.dataset.rate <= value) {
					s.classList.add("active");

				}else{
					s.classList.remove("active");
				}
			});
		});
	});
});


/*💬 Review Komentar Pengguna*/
const reviewForm = document.querySelector(".review-form");
const reviewContainer = document.querySelector(".review-container");

reviewForm.addEventListener("submit", (e)=>{
	e.preventDefault();

	const name =document.querySelector(".review-name").value;
	const text =document.querySelector(".review-text").value;

	const card = document.createElement("div");
	card.classList.add("review-card");

	card.innerHTML=` <h3> ${name} </h3> <p>${text}</p>`;

	reviewContainer.appendChild(card);
	reviewForm.reset();

});

// /*Sort Produk (Harga Termurah / Termahal)*/
const shortProduct = document.querySelector("#sortProduct");

const productContainer = document.querySelector(".product-container");

shortProduct.addEventListener("change", ()=>{
	const cardsArray=Array.from(cards);

	cardsArray.sort((a,b)=>{
		const priceA=parseInt(a.dataset.price);

		const priceB=parseInt(b.dataset.price);

		if (shortProduct.value==="low") {
			return priceA-priceB;
		}

		if (shortProduct.value==="hight") {
			return priceB-priceA;
		}

		return 0;
	});

	cardsArray.forEach((card)=>{
		productContainer.appendChild(card);
	});

	
});

// // /*<!-- 📄 Pagination (Halaman Produk) -->*/
const prevPage = document.querySelector("#prevPage");
const nextPage = document.querySelector("#nextPage");
const pageNumber = document.querySelector(".page-number");

let currentPage =1;
const itemsPerPage =6;
let allProducts=[];


const loading = document.querySelector(".loading");

// Ambil produk dari API (Fetch API)
// const productContainer = document.querySelector(".product-container");


async function getProducts(){

	try{ loading.style.display="block";

	const response = await fetch("https://fakestoreapi.com/products");
	allProducts = await response.json();

	renderProducts();

	loading.style.display ="none";

	}
catch(error){console.log(error);

}

}

getProducts();


// Function Page 1
function renderProducts(){ productContainer.innerHTML="";

const start= (currentPage-1)*itemsPerPage;
const end= start+itemsPerPage;

const currentProducts= allProducts.slice(start,end);

currentProducts.forEach((product)=>{

const card= document.createElement("div");

card.classList.add("product-card");

card.innerHTML=`
	<img src="${product.image}">

	<h3>
		${product.title.slice(0,25)}
	</h3>

	<p>
		Rp ${Math.floor(product.price*16000).toLocaleString()}
	</p>

	<button class="btn">

	Beli Sekarang

	</button> `;

productContainer.appendChild(card);

});

	pageNumber.textContent= currentPage;

}


// Function Page 2
nextPage.addEventListener( "click",()=>{

	if(currentPage < Math.ceil(allProducts.length/itemsPerPage)){

	currentPage++;
	renderProducts();

	}

});


	prevPage.addEventListener("click",()=>{

	if(currentPage >1){ 
	   currentPage--;
		renderProducts();

	}

});