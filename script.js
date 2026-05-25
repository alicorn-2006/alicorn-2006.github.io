/*Zoe Ellis T251083*/
const productName = document.getElementById("productName");
const category = document.getElementById("category");
const yarnCost = document.getElementById("yarnCost");
const hoursWorked = document.getElementById("hoursWorked");
const difficulty = document.getElementById("difficulty");
const profitMargin = document.getElementById("profitMargin");
const productNotes = document.getElementById("productNotes");
const productImage = document.getElementById("productImage");
const imagePreview = document.getElementById("imagePreview");
const calculateBtn = document.getElementById("calculateBtn");
const saveBtn = document.getElementById("saveBtn");
const productContainer = document.getElementById("productContainer");
const themeToggle = document.getElementById("themeToggle");
const hourlyRate = 46;
const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");
const exportBtn = document.getElementById("exportBtn");
const totalProductsText = document.getElementById("totalProducts");
const averagePriceText = document.getElementById("averagePrice");
const toast = document.getElementById("toastNotification");

let finalPrice = 0;
let uploadedImage = "";
let products = JSON.parse(localStorage.getItem("stitchRateProducts")) || [];

displayProducts();

function showToast(message){
    // SET MESSAGE
    toast.textContent = message;
    // SHOW TOAST
    toast.classList.add("show");
    // HIDE AFTER DELAY
    setTimeout(function(){toast.classList.remove("show");}, 3000);
}

function calculatePrice(){
    // GET VALUES
    const name = productName.value.trim();
    const selectedCategory = category.value;
    const yarn = Number(yarnCost.value);
    const hours = Number(hoursWorked.value);
    const difficultyMultiplier = Number(difficulty.value);
    const profit = Number(profitMargin.value);
    
    // VALIDATION
    if(name === ""){
        showToast("Please enter a product name.");
        productName.focus();
        return;
    }

    if(selectedCategory === ""){
        showToast("Please select a category.");
        category.focus();
        return;

    }

    if(yarnCost.value === ""){
        showToast("Please enter the yarn cost.");
        yarnCost.focus();
        return;
    }

    if(yarn <= 0){
        showToast("Yarn cost must be greater than 0.");
        yarnCost.focus();
        return;
    }

    if(hoursWorked.value === ""){
        showToast("Please enter hours worked.");
        hoursWorked.focus();
        return;
    }

    if(hours <= 0){
        showToast("Hours worked must be greater than 0.");
        hoursWorked.focus();
        return;
    }

    if(difficulty.value === ""){
        showToast("Please select a difficulty level.");
        difficulty.focus();
        return;
    }

    if(profitMargin.value === ""){
        showToast("Please enter a profit margin.");
        profitMargin.focus();
        return;
    }

    if(profitMargin.value < 10){
        showToast("To protect your pricing, a 10% minimum profit was added. Click 'Calculate Price' again to proceed.");
        profitMargin.value = 10;
        profit = 10;
        profitMargin.focus();
        return;
    };

    // LABOUR COST
    const labourCost = hours * hourlyRate;

    // BASE PRICE
    const basePrice = yarn + labourCost;

    // DIFFICULTY INCREASE
    const difficultyIncrease = basePrice * (difficultyMultiplier - 1);

    // ADJUSTED PRICE
    const adjustedPrice = basePrice + difficultyIncrease;

    //PPROFIT AMOUNT
    const profitAmount = adjustedPrice * (profit / 100);
    
    // PRICE BREAKDOWN
    const priceBreakdown = document.getElementById("priceBreakdown");

    // FINAL PRICE
    finalPrice = adjustedPrice + profitAmount;
    finalPrice = Math.ceil(finalPrice / 10) *10;

    showToast("Price calculated successfully!");

    document.querySelector(".result").scrollIntoView({behavior: "smooth", block: "start"});

    let difficultyLabel = "";
    if(difficultyMultiplier === 1){
        difficultyLabel = "Beginner (+0%)";
    }

    else if(difficultyMultiplier === 1.15){
        difficultyLabel = "Intermediate (+15%)";
    }

   else{
    difficultyLabel ="Advanced (+30%)";
    }    

    //DISPLAY PRICE BREAKDOWN
    priceBreakdown.innerHTML = `
    <div class="break-header">
     <div>Final Price</div>
     <div class="break-price">R${finalPrice.toFixed(2)}</div>
    </div>
    <div class="break-row">Material
      <span>R${yarn.toFixed(2)}</span>
    </div>
    <div class="break-row">Labour
      <span>R${labourCost.toFixed(2)}</span>
    </div>
    <div class="break-row">Difficulty
      <span>+R${difficultyIncrease.toFixed(2)}</span>
    </div>
    <div class="break-row">Profit
      <span>+R${profitAmount.toFixed(2)}</span>
    </div>
    <div class="break-row">Difficulty Level
      <span>${difficultyLabel}</span>
    </div>
    <hr>
    <div class="break-total">Total
      <span>R${finalPrice.toFixed(2)}</span>
    </div>
  `;

   

    // RESULT ANIMATION
    const resultCards = document.querySelectorAll(".result-item");
        resultCards.forEach(function(card){
        card.animate(
            [{opacity: 0,
              transform: "translateY(15px)"},
            {opacity: 1,
             transform: "translateY(0)"}],
            {duration: 500});
        });

    }

    productImage.addEventListener("change", function(){
    const file = this.files[0];
    // CHECK FILE EXISTS
    if(!file){return;}

    // ALLOW ALL IMAGE TYPES
    const validImage = file.type.startsWith("image/");
    if(!validImage){
        showToast("Please upload an image file.");
        productImage.value = "";
        return;
    }

    // CREATE READER
    const reader = new FileReader();
    reader.onload = function(event){
        uploadedImage = event.target.result;
        imagePreview.src = uploadedImage;
        imagePreview.style.display = "block";
        document.querySelector(".image-preview").classList("has-image");
        imagePreview.parentElement.classList("has-image");

        // IMAGE ANIMATION
        imagePreview.animate(
            [{opacity: 0,
              transform: "scale(0.9)"
             },
            {opacity: 1,
             transform: "scale(1)"
            }],
            {duration: 500}
        );
    };

    // READ IMAGE
    reader.readAsDataURL(file);

});

function getDifficultyLabel(value){
    if(Number(value) === 1){
    return "Beginner (+0%)";
    }

    if(Number(value) === 1.15){
    return "Intermediate (+15%)";
    }
    return "Advanced (+30%)";

}

function saveProduct(){
    // CHECK REQUIRED FIELDS
    if(
        productName.value.trim() === "" ||
        category.value === "" ||
        yarnCost.value === "" ||
        hoursWorked.value === "" ||
        difficulty.value === "" ||
        profitMargin.value === "" ||
        uploadedImage === ""
    ){
        showToast("Please complete all required fields before saving.");
        return;
    }

    // CHECK CALCULATION
    if(finalPrice === 0){
        showToast("Please calculate the price before saving.");
        return;
    }

    // REQUIRE IMAGE

    if(uploadedImage === ""){
        showToast("Please upload a product image.");
        productImage.focus();
        return;
    }

    // CREATE PRODUCT OBJECT
    const product = {
        id: Date.now(),
        edting: false,
        name: productName.value,
        category: category.value,
        yarnCost: yarnCost.value,
        hoursWorked: hoursWorked.value,
        difficulty: difficulty.value === "1" ? "Beginner (+0%)" : difficulty.value === "1.15" ? "Intermediate (+15%)" : "Advanced (+30%)",
        profitMargin: profitMargin.value,
        // OPTIONAL DESCRIPTION
        notes: productNotes.value || "No description added.",
        price: finalPrice.toFixed(2),
        image: uploadedImage,
        date: new Date().toLocaleDateString()
    };
    products.push(product);
    localStorage.setItem("stitchRateProducts", JSON.stringify(products));
    displayProducts();
    showToast("Product saved successfully");
    resetForm();

    // RESET FORM
    productName.value = "";
    category.value = "";
    yarnCost.value = "";
    hoursWorked.value = "";
    difficulty.value = "";
    profitMargin.value = "";
    productNotes.value = "";
    productImage.value = "";

    // RESET IMAGE
    uploadedImage = "";
    imagePreview.src = "";
    imagePreview.style.display = "none";

    // SUCCESS MESSAGE
    showToast("Product saved successfully!");
    window.scrollTo({top: 0, behavior: "smooth"});   

    filterCategory.value = "All";

    displayProducts(products);
}

// =========================
// EXPORT PRODUCTS
// =========================

// EXPORT PRODUCTS
exportBtn.addEventListener("click", () => {

    if(products.length === 0){
        showToast("No saved products to export.");
        return;
    }

    let html = `

    <html>

    <head>

        <title>Stitch Rate Export</title>

        <link rel="preconnect" href="https://fonts.googleapis.com">

        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

        <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">

        <style>

            *{
                margin:0;
                padding:0;
                box-sizing:border-box;
            }

            body{
                font-family:'Poppins',sans-serif;

                background:
                linear-gradient(
                    180deg,
                    #F8F1E8,
                    #EFE2D2
                );

                color:#4A372C;

                padding:2rem;
            }

            .export-header{
                text-align:center;
                margin-bottom:3rem;
            }

            .export-banner-logo{
                width:320px;
                max-width:90%;
                height:auto;
                margin-bottom:1rem;
            }

            .export-subtitle{
                color:#8A5C43;
                letter-spacing:2px;
                margin-top:0.5rem;
            }

            .print-btn{
                margin-top:2rem;
                padding:1rem 1.5rem;
                border:none;
                border-radius:50px;
                background:#8A5C43;
                color:white;
                cursor:pointer;
                font-weight:600;
                font-size:1rem;
            }

            .product-container{
                display:grid;
                grid-template-columns: repeat(3, 1fr);
                justify-content: center;
                gap:1.2rem;
                max-width: 1200px;
                margin: 0 auto;
            }

            .product-card{
                width: 100%;
                background:#FFF8F1;
                border-radius:24px;
                overflow:hidden;
                border:2px solid #E2CDBB;
                box-shadow: 0 6px 18px rgba(74,55,44,0.10);
                break-inside: avoid;
                page-brake-inside: avoid;
            }

            .product-card img{
                width:100%;
                height:130px;
                object-fit:cover;
            }

            .product-info{
                padding: 0.8rem;
            }

            .product-info h3{
                font-family:'DM Serif Display', serif;
                color:#8A5C43;
                margin-bottom:1rem;
                font-size:1.2rem;
            }

            .product-info p{
                margin-bottom:0.35rem;
                font-size:0.78rem;
                line-height:1.4;
            }

            .price{
                font-size:1rem;
                font-weight:600;
                color:#8A5C43;
                margin:0.5rem;
            }

            .notes{
                margin-top:1rem;
                padding-top:1rem;
                border-top:
                1px solid rgba(0,0,0,0.08);
                opacity:0.9;
            }

            .export-footer{
                text-align:center;
                margin-top:4rem;
                padding-top:2rem;
                border-top:
                1px solid rgba(0,0,0,0.08);
                color:#8A5C43;
                opacity:0.8;
            }

            @media print{
                .print-btn{display:none;}
                body{
                    background:white;
                    padding:1rem;
                }

                .product-card{
                    box-shadow:none;
                }

                .product-container{
                    grid-template-columns: repeat(3, 1fr);
                }

                .product-card{
                max-width: none;
                }
            }

        </style>

    </head>

    <body>

        <div class="export-header">

            <img
                src="stitch-rate-horizontal-logo.png"
                class="export-banner-logo"
                alt="Stitch Rate Logo"
            >

            <p class="export-subtitle">
                Crochet Pricing & Product Studio
            </p>

            <button
                class="print-btn"
                onclick="window.print()"
            >
                Print / Save PDF
            </button>

        </div>

        <div class="product-container">
    `;

   products.forEach(product => {

    html += `

    <div class="product-card">

        ${
            product.image
            ?
            `<img src="${product.image}" alt="${product.name}">`
            :
            ""
        }

        <div class="product-info">

            <h3>${product.name}</h3>

            <p><strong>Price: </strong>
            R${product.price} 
            </p>

            <p>
                <strong>Category: </strong>
                ${product.category}
            </p>

            <p>
                <strong>Difficulty</strong>
                ${product.difficulty}
            </p>

            <p>
                <strong>Yarn Cost: </strong>
                R${product.yarnCost}
            </p>
            
            <p>
                <strong>Date: </strong>
                ${product.date || new Date().toLocaleDateString()}
            </p>


        </div>

    </div>

    `;
});

    html += `

        </div>

        <div class="export-footer">

            <p>
                Designed and Developed by Zoe Ellis | &copy; 2026 Stitch Rate. All Rights Reserved.
            </p>

        </div>
    </body>

    </html>
    `;

    const exportWindow = window.open("", "_blank");

    exportWindow.document.write(html);

    exportWindow.document.close();

});

function displayProducts(){
    totalProductsText.textContent = products.length;
    const totalPrice = products.reduce(
        (sum, product) =>
        sum + Number(product.price),
        0
    );
    const averagePrice = products.length > 0 ? totalPrice / products.length: 0;
    averagePriceText.textContent = `R${averagePrice.toFixed(2)}`;
    productContainer.innerHTML = "";

    // SEARCH VALUE
    const searchValue = searchInput.value.toLowerCase();
    // FILTER VALUE
    const selectedCategory = filterCategory.value;
    // FILTER PRODUCTS
    const filteredProducts =
        products.filter(function(product){
            const matchesSearch = product.name.toLowerCase().includes(searchValue);
            const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
            return (matchesSearch && matchesCategory);
        });

    // EMPTY MESSAGE
    if(filteredProducts.length === 0){
        productContainer.innerHTML = `
            <p class="empty-message">No matching products found.</p>
        `;
        return;
    }
    // DISPLAY PRODUCTS
    filteredProducts.forEach(function(product){
        const card = document.createElement("div");
        card.classList.add("product-card");
        card.innerHTML = `<img src="${product.image}"alt="${product.name}">
    <div class="product-info">
        ${product.editing ? ` <input type="text" value="${product.name}" id="edit-name-${product.id}">
            <select id="edit-category-${product.id}">
                <option ${product.category === "Top" ? "selected" : ""}>Top</option>
                <option ${product.category === "Skirt" ? "selected" : ""}>Skirt</option>
                <option ${product.category === "Dress" ? "selected" : ""}>Dress</option>
                <option ${product.category === "Bag" ? "selected" : ""}>Bag</option>
                <option ${product.category === "Accessories" ? "selected" : ""}>Accessories</option>
                <option ${product.category === "Plushies" ? "selected" : ""}>Plushie</option>
            </select>

            <input type="number" value="${product.price}" id="edit-price-${product.id}">
            <textarea id="edit-notes-${product.id}">${product.notes}</textarea>
            <button class="save-edit-btn" onclick="saveEdit(${product.id})">Save Changes</button>
            ` : `

            <h3>${product.name}</h3>
            <p><strong>Price:</strong>R${product.price}</p>
            <p><strong>Category:</strong>${product.category}</p>
            <p><strong>Difficulty:</strong>${product.difficulty}</p>
            <p><strong>Yarn Cost: </strong>${product.yarnCost}</p>
            <p><strong>Date:</strong>${product.date}</p>
            <p>${product.notes}</p>

            <button class="edit-btn" onclick="toggleEdit(${product.id})">Edit</button>
            <button class="delete-btn" onclick="deleteProduct(${product.id})">Delete</button>
            `
            }

        </div>
        `;
        productContainer.appendChild(card);
    });
}

function editProduct(id){
    const product = products.find(p => p.id === id);
    // LOAD VALUES INTO FORM
    productName.value = product.name;
    category.value = product.category;
    yarnCost.value = product.yarnCost;
    hoursWorked.value = product.hoursWorked;
    profitMargin.value = product.profitMargin;
    productNotes.value = product.notes;
    imagePreview.src = product.image;
    imagePreview.style.display = "block";
    uploadedImage =product.image;
    // REMOVE OLD PRODUCT
    products = products.filter(p => p.id !== id);
    localStorage.setItem("stitchRateProducts",JSON.stringify(products));
    displayProducts();
    // SCROLL TO FORM
    window.scrollTo({top: 0, behavior: "smooth"});
}

function toggleEdit(id){
    products = products.map(function(product){
        if(product.id === id){product.editing = !product.editing;}
        return product;
    });
    displayProducts();
}

function saveEdit(id){
    products = products.map(function(product){
        if(product.id === id){
            product.name = document.getElementById(`edit-name-${id}`).value;
            product.category = document.getElementById(`edit-category-${id}`).value;
            product.price = document.getElementById(`edit-price-${id}`).value;
            product.notes = document.getElementById(`edit-notes-${id}`).value;
            product.editing = false;
        }
        return product;
    });

    localStorage.setItem("stitchRateProducts",JSON.stringify(products));
    displayProducts();
    showToast("Product updated successfully!");
    }

   function deleteProduct(id){
    // WARNING MESSAGE
    const confirmDelete = confirm("Are you sure you want to delete this product?");
    // STOP IF CANCELLED
    if(!confirmDelete){return;}
    // DELETE PRODUCT
    products = products.filter(function(product){return product.id !== id;});
    // UPDATE LOCAL STORAGE
    localStorage.setItem("stitchRateProducts",JSON.stringify(products));
    // RELOAD PRODUCTS
    displayProducts();
}

document.getElementById("priceBreakdown").innerHTML =`
    <div class="empty-breakdown">
      Calculate a product to see pricing
    </div>
`;

themeToggle.addEventListener("click", function(){document.body.classList.toggle("dark-mode");});
calculateBtn.addEventListener("click", calculatePrice);
saveBtn.addEventListener("click", saveProduct);
searchInput.addEventListener("input",displayProducts);
filterCategory.addEventListener("change",displayProducts);

let deferredPrompt;
const installBtn = document.getElementById("installBtn");
installBtn.style.display = "none";
window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.style.display = "block";
});

installBtn.addEventListener("click", async () => {
    if(!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if(outcome === "accepted"){
        showToast("Stitch Rate Installed!");
    }
    deferredPrompt = null;
    installBtn.style.display = "none";
});