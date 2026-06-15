const cl = console.log;

const  productform = document.getElementById('productform')
const category = document.getElementById('category')
const title = document.getElementById('title')
const description = document.getElementById('description')
const price = document.getElementById('price')
const image = document.getElementById('image')
const rating = document.getElementById('rating')
const count = document.getElementById('Count')
const Addproduct = document.getElementById('Addproduct')
const Updateproduct = document.getElementById('Updateproduct')
const productcontainer = document.getElementById('productcontainer')
const spinner = document.getElementById('spinner')
const Addform = document.getElementById('AddForm')
const closebtn = document.querySelectorAll('.close')


function snackbar(msg,icon){
	swal.fire({
		title : msg,
		icon : icon,
		timer : 3000
	})
}





let productArr =[]


let Base_URl = `https://fakestoreapi.com/products`

function fetchproducts(){
	spinner.classList.remove('d-none')
    let xhr = new XMLHttpRequest()

    xhr.open('GET',Base_URl)

    xhr.send(null)

    xhr.onload = function () {
        if(xhr.status >= 200 && xhr.status <= 299){
            productArr = JSON.parse(xhr.response)
			cl(productArr)
            cratecards(productArr.reverse())
        }

		spinner.classList.add('d-none')

    }
}

fetchproducts()

function cratecards(arr){
    let result = ``

    arr.forEach(ele => {
        result+=`<div class="col-md-4 my-4" id = ${ele.id}>
					<div class="card h-100">
						<div class="card-header bg-success text-black">
							<div class="row d-flex justify-content-between align-items-center">
								<div class="col-md-8">
									<h2>${ele.title}</h2>
								</div>
								<div class="col-md-3 offset-md-1">
									<span class="badge badge-success">${ele.rating.rate}</span>
								</div>
							</div>
						</div>
						<div class="card-body p-0">
							<div class="row shadow p-3 mb-5 bg-white rounded m-0">
								<div class="col-md-10">
									<strong>${ele.description}</strong>
								</div>
							</div>
							<div class="row justify-content-between mb-3">
								<div class="col-md-8">
									<img src="${ele.image}" alt="">
								</div>
								<div class="col-md-4">
									<div class="row">
										<div class="col-md-12 text-center ">
											<strong>${ele.title}</strong>
											<strong>Price</strong>
											<div>
												<strong>$${ele.price}</strong>
											</div>
												<strong class="text-danger">Only ${ele.rating.count} left !!</strong>

											<div class="mt-3">
												<button class="btn-sm btn-primary">ADD TO CART <i class="fa-solid fa-cart-shopping fa-2x text-warning"></i></button>
											</div>
											
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="card-footer bg-warning d-flex justify-content-between align-items-center">
							<button class="btn btn-sm btn-primary" onclick="Onedit(${ele.id})">Edit</button>
							<button class="btn btn-sm btn-danger" onclick="Onremove(${ele.id})">Remove</button>

						</div>
					</div>
				</div>`
        
    });
    productcontainer.innerHTML = result
}

function onclickhandl(){
	const overlay =document.getElementById('overlay')
	const productmodel =document.getElementById('productmodel')

	overlay.classList.toggle('active')
	productmodel.classList.toggle('active')

	productform.reset()

	Addproduct.classList.remove('d-none')
	Updateproduct.classList.add('d-none')


}


function onsubmit(ele){
	spinner.classList.remove('d-none')

	ele.preventDefault()

	let newObj ={
		category : category.value,
		title : title.value,
		description : description.value,
		price : price.value,
		image : image.value,
		rating : {
			rate : rating.value,
			count : count.value

		}

	}

	productArr.unshift(newObj)

	let xhr = new XMLHttpRequest()

	xhr.open('POST',Base_URl)
	
	xhr.send(JSON.stringify(newObj))

	xhr.onload = function (){
		if(xhr.status >= 200 && xhr.status <= 299){
			let res = JSON.parse(xhr.response)

			createnewcard(newObj,res)
			snackbar(`The New Product with Id ${res.id} is Added Successfully !!!`,'success')
		}
		spinner.classList.add('d-none')

		onclickhandl()

	}


}


function createnewcard(newObj,res){
	let div = document.createElement('div')
	div.className = `col-md-4 my-4`
	div.id = res.id

	div.innerHTML = `<div class="card h-100">
						<div class="card-header bg-success text-black">
							<div class="row d-flex justify-content-between align-items-center">
								<div class="col-md-8">
									<h2>${newObj.title}</h2>
								</div>
								<div class="col-md-3 offset-md-1">
									<span class="badge badge-success">${newObj.rating.rate}</span>
								</div>
							</div>
						</div>
						<div class="card-body p-0">
							<div class="row shadow p-3 mb-5 bg-white rounded m-0">
								<div class="col-md-10">
									<strong>${newObj.description}</strong>
								</div>
							</div>
							<div class="row justify-content-between mb-3">
								<div class="col-md-8">
									<img src="${newObj.image}" alt="">
								</div>
								<div class="col-md-4">
									<div class="row">
										<div class="col-md-12 text-center ">
											<strong>${newObj.title}</strong>
											<strong>Price</strong>
											<div>
												<strong>$${newObj.price}</strong>
											</div>
												<strong class="text-danger">Only ${newObj.rating.count} left !!</strong>

											<div class="mt-3">
												<button class="btn-sm btn-primary">ADD TO CART <i class="fa-solid fa-cart-shopping fa-2x text-warning"></i></button>
											</div>
											
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="card-footer bg-warning d-flex justify-content-between align-items-center">
							<button class="btn btn-sm btn-primary" onclick="Onedit(${res.id})">Edit</button>
							<button class="btn btn-sm btn-danger" onclick="Onremove(${res.id})">Remove</button>

						</div>
					</div>`

	productcontainer.prepend(div)
	
}


function Onedit(id){
	spinner.classList.remove('d-none')

	let editId = id;
	localStorage.setItem('EditId',editId)

	let editUrl = `${Base_URl}/${editId}`

	let xhr = new XMLHttpRequest()

	xhr.open('GET',editUrl)

	xhr.send(null)

	xhr.onload = function (){
		if(xhr.status >= 200 && xhr.status <= 299){
			let editobj = JSON.parse(xhr.response)
			onclickhandl()
			category.value = editobj.category
			title.value = editobj.title
			description.value = editobj.description
			price.value = editobj.price
			image.value = editobj.image
			rating.value = Math.floor(editobj.rating.rate)
			count.value = editobj.rating.count

			Addproduct.classList.add('d-none')
			Updateproduct.classList.remove('d-none')

		}


		spinner.classList.add('d-none')

	}


}

function onupdate(){
	spinner.classList.remove('d-none')

	let updateID = localStorage.getItem('EditId')

	let updateURl = `${Base_URl}/${updateID}`


	let updateobj ={
		category : category.value,
		title : title.value,
		description : description.value,
		price : price.value,
		image : image.value,
		rating : {
			rate : rating.value,
			count : count.value

		},
		id : updateID
	}

	let xhr = new XMLHttpRequest()

	xhr.open('PATCH',updateURl)

	xhr.send(JSON.stringify(updateobj))

	xhr.onload = function (){
		if(xhr.status >= 200 && xhr.status <= 299){
			let div =document.getElementById(updateID)

			div.innerHTML =`<div class="card h-100">
						<div class="card-header bg-success text-black">
							<div class="row d-flex justify-content-between align-items-center">
								<div class="col-md-8">
									<h2>${updateobj.title}</h2>
								</div>
								<div class="col-md-3 offset-md-1">
									<span class="badge badge-success">${updateobj.rating.rate}</span>
								</div>
							</div>
						</div>
						<div class="card-body p-0">
							<div class="row shadow p-3 mb-5 bg-white rounded m-0">
								<div class="col-md-10">
									<strong>${updateobj.description}</strong>
								</div>
							</div>
							<div class="row justify-content-between mb-3">
								<div class="col-md-8">
									<img src="${updateobj.image}" alt="">
								</div>
								<div class="col-md-4">
									<div class="row">
										<div class="col-md-12 text-center ">
											<strong>${updateobj.title}</strong>
											<strong>Price</strong>
											<div>
												<strong>$${updateobj.price}</strong>
											</div>
												<strong class="text-danger">Only ${updateobj.rating.count} left !!</strong>

											<div class="mt-3">
												<button class="btn-sm btn-primary">ADD TO CART <i class="fa-solid fa-cart-shopping fa-2x text-warning"></i></button>
											</div>
											
										</div>
									</div>
								</div>
							</div>
						</div>
						<div class="card-footer bg-warning d-flex justify-content-between align-items-center">
							<button class="btn btn-sm btn-primary" onclick="Onedit(${updateID})">Edit</button>
							<button class="btn btn-sm btn-danger" onclick="Onremove(${updateID})">Remove</button>

						</div>
					</div>`


			onclickhandl()


			snackbar(`The  Product with Id ${updateID} is Updated Successfully !!!`,'success')

		}



		spinner.classList.add('d-none')







	}




}

function Onremove(id){
	let removeId = id
	let removeUrl = `${Base_URl}/${removeId}`



	Swal.fire({
	title: "Are you sure?",
	text: "You won't be able to revert this!",
	icon: "warning",
	showCancelButton: true,
	confirmButtonColor: "#3085d6",
	cancelButtonColor: "#d33",
	confirmButtonText: "Yes, delete it!"
	}).then((result) => {
	if (result.isConfirmed){
		
	let xhr = new XMLHttpRequest()
	xhr.open('DELETE',removeUrl)

	xhr.send()

	xhr.onload = function (){
		if(xhr.status >= 200 && xhr.status <= 299){
			
			document.getElementById(removeId).remove()

			snackbar(`The Product with Id ${removeId} is Removed Successfully !!!`,'success')

		}
	}

	}
	});












	
}



Addform.addEventListener('click',onclickhandl)
closebtn.forEach(ele =>{
	ele.addEventListener('click',onclickhandl)
})

productform.addEventListener('submit',onsubmit)
Updateproduct.addEventListener('click',onupdate)