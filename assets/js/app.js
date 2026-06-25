const cl = console.log;

// UI Elements
const spinner = document.getElementById('spinner');
const productContainer = document.getElementById('productContainer');
const productForm = document.getElementById('productForm');

const titleControl = document.getElementById('title');
const priceControl = document.getElementById('price');
const descControl = document.getElementById('description');
const categoryControl = document.getElementById('category');
const imageControl = document.getElementById('image');

const addProductBtn = document.getElementById('addProductBtn');
const updateProductBtn = document.getElementById('updateProductBtn');
const openModalBtn = document.getElementById('openModalBtn');

// API Settings
const BASE_URL = `https://fakestoreapi.com`;
const PRODUCT_URL = `${BASE_URL}/products`;

let productsArr = [];
let updateId = null;

// Notification engine
function snackbar(msg, icon) {
    Swal.fire({ title: msg, icon: icon, timer: 3000 });
}

// Tooltip activator
function initTooltips() {
    $('[data-toggle="tooltip"]').tooltip({ boundary: 'window' });
}

// Reusable HTML Template matching your new layout
function createProductCardHTML(prod) {
    return `
        <div class="card h-100 shadow-sm bg-white border-0">
            <div class="custom-card-header text-capitalize text-truncate">${prod.title}</div>
            <div class="p-3 text-center bg-white">
                <img src="${prod.image || 'https://via.placeholder.com/150'}" class="img-fluid" alt="${prod.title}">
            </div>
            <div class="card-body d-flex flex-column justify-content-between pt-0">
                <p class="card-text text-muted text-truncate mb-2">${prod.description || ''}</p>
                <div>
                    <p class="mb-1 font-weight-bold text-dark dynamic-price">Price: $${prod.price}</p>
                    <p class="mb-3 small text-secondary dynamic-category">Category: ${prod.category}</p>
                    <div class="d-flex justify-content-between">
                        <button onclick="onEdit('${prod.id}')" class="btn btn-sm btn-primary px-3 font-weight-bold">Edit</button>
                        <button onclick="onRemove('${prod.id}')" class="btn btn-sm btn-danger px-3 font-weight-bold">Remove</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Fetch Grid (GET)
function fetchProducts() {
    spinner.style.display = 'flex';
    let xhr = new XMLHttpRequest();
    xhr.open('GET', PRODUCT_URL);
    xhr.send(null);

    xhr.onload = function () {
        spinner.style.display = 'none';
        if (xhr.status >= 200 && xhr.status <= 299) {
            productsArr = JSON.parse(xhr.response);
            renderProductCards(productsArr.reverse());
        } else {
            snackbar('Error fetching products!', 'error');
        }
    };
    xhr.onerror = () => { spinner.style.display = 'none'; snackbar('Network Error!', 'error'); };
}

function renderProductCards(arr) {
    let result = '';
    arr.forEach(prod => {
        result += `<div class="col-xl-4 col-md-6 col-12 mb-4" id="product-${prod.id}">${createProductCardHTML(prod)}</div>`;
    });
    productContainer.innerHTML = result;
    initTooltips();
}

// Create Product (POST)
function onProductSubmit(eve) {
    eve.preventDefault();

    let PRODUCT_OBJ = {
        title: titleControl.value,
        price: priceControl.value,
        description: descControl.value,
        category: categoryControl.value,
        image: imageControl.value
    };

    spinner.style.display = 'flex';
    let xhr = new XMLHttpRequest();
    xhr.open('POST', PRODUCT_URL);
    xhr.setRequestHeader('Content-Type', 'application/json; charset=UTF-8');
    xhr.send(JSON.stringify(PRODUCT_OBJ));

    xhr.onload = function () {
        spinner.style.display = 'none';
        if (xhr.status >= 200 && xhr.status <= 299) {
            let res = JSON.parse(xhr.response);
            
            let completeObj = {
                id: res.id || Math.floor(Math.random() * 1000),
                title: res.title || PRODUCT_OBJ.title,
                price: res.price || PRODUCT_OBJ.price,
                description: res.description || PRODUCT_OBJ.description,
                category: res.category || PRODUCT_OBJ.category,
                image: res.image || PRODUCT_OBJ.image
            };

            $('#productModal').modal('hide'); // Modal बंद करणे
            productForm.reset();

            let div = document.createElement('div');
            div.className = 'col-xl-4 col-md-6 col-12 mb-4';
            div.id = `product-${completeObj.id}`;
            div.innerHTML = createProductCardHTML(completeObj);
            
            productContainer.insertBefore(div, productContainer.firstChild);
            initTooltips();
            snackbar(`New product added successfully!`, 'success');
        }
    };
}

// Edit Mode Picker (GET Single)
function onEdit(id) {
    updateId = id;
    let EDIT_URL = `${PRODUCT_URL}/${updateId}`;

    spinner.style.display = 'flex';
    let xhr = new XMLHttpRequest();
    xhr.open('GET', EDIT_URL);
    xhr.send(null);

    xhr.onload = function () {
        spinner.style.display = 'none';
        
        let cardElement = document.getElementById(`product-${id}`);
        let localTitle = cardElement ? cardElement.querySelector('.custom-card-header').innerText : '';
        let localDesc = cardElement ? cardElement.querySelector('.card-text').innerText : '';
        let localImg = cardElement ? cardElement.querySelector('img').getAttribute('src') : '';

        if (xhr.status >= 200 && xhr.status <= 299) {
            let res = JSON.parse(xhr.response);
            titleControl.value = res.title || localTitle;
            priceControl.value = res.price || '0';
            descControl.value = res.description || localDesc;
            categoryControl.value = res.category || '';
            imageControl.value = res.image || localImg;
        } else {
            titleControl.value = localTitle;
            descControl.value = localDesc;
            imageControl.value = localImg;
        }

        addProductBtn.classList.add('d-none');
        updateProductBtn.classList.remove('d-none');
        
        // Modal ओपन करणे
        $('#productModal').modal('show');
    };
}

// Update Action (PATCH)
function onUpdateProduct() {
    let UPDATE_OBJ = {
        title: titleControl.value,
        price: priceControl.value,
        description: descControl.value,
        category: categoryControl.value,
        image: imageControl.value
    };

    spinner.style.display = 'flex';
    let UPDATE_URL = `${PRODUCT_URL}/${updateId}`;

    let xhr = new XMLHttpRequest();
    xhr.open('PATCH', UPDATE_URL);
    xhr.setRequestHeader('Content-Type', 'application/json; charset=UTF-8');
    xhr.send(JSON.stringify(UPDATE_OBJ));

    xhr.onload = function () {
        spinner.style.display = 'none';
        $('#productModal').modal('hide'); // Modal बंद करणे
        
        let cardElement = document.getElementById(`product-${updateId}`);
        if(cardElement) {
            cardElement.querySelector('.custom-card-header').innerText = UPDATE_OBJ.title;
            cardElement.querySelector('.card-text').innerText = UPDATE_OBJ.description;
            cardElement.querySelector('img').setAttribute('src', UPDATE_OBJ.image);
            cardElement.querySelector('.dynamic-price').innerHTML = `Price: $${UPDATE_OBJ.price}`;
            cardElement.querySelector('.dynamic-category').innerHTML = `Category: ${UPDATE_OBJ.category}`;
            
            cardElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            cardElement.classList.add('highlight');
            setTimeout(() => { cardElement.classList.remove('highlight'); }, 3000);
        }

        initTooltips();
        productForm.reset();
        updateId = null;
    };
}

// Remove Action (DELETE)
function onRemove(id) {
    Swal.fire({
        title: 'Are you sure?',
        text: 'Do you want to remove this product?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, Remove'
    }).then(result => {
        if (result.isConfirmed) {
            spinner.style.display = 'flex';
            let REMOVE_URL = `${PRODUCT_URL}/${id}`;

            let xhr = new XMLHttpRequest();
            xhr.open('DELETE', REMOVE_URL);
            xhr.send(null);

            xhr.onload = function () {
                spinner.style.display = 'none';
                if (xhr.status >= 200 && xhr.status <= 299) {
                    let cardElement = document.getElementById(`product-${id}`);
                    if(cardElement) cardElement.remove();
                    snackbar('Product removed successfully !!!', 'success');
                }
            };
        }
    });
}

// Reset Form fields when Modal is closed completely
$('#productModal').on('hidden.bs.modal', function () {
    productForm.reset();
    updateId = null;
    addProductBtn.classList.remove('d-none');
    updateProductBtn.classList.add('d-none');
});

// App Inits
fetchProducts();
productForm.addEventListener('submit', onProductSubmit);
updateProductBtn.addEventListener('click', onUpdateProduct);