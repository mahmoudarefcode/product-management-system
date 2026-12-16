  
  // get total
// create product
// save localStorage
// clear inputs
// read
// count
// delet
// updat
// search 
// clean data

let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let btnCreate = document.getElementById("btnCreate");

let mode = "create";
let tmp;



  // function gettotal it's Calculate the finisl price
function getTotal(){
  if(price.value != ""){
    let result = ( +price.value + +taxes.value + +ads.value ) - +discount.value;
    total.innerHTML = result
    total.style.background="#040"
  }else{
    total.innerHTML = ""
    total.style.background="tomato"
  }
}
getTotal();



// Make function To Create products and Count
let dataProduct;
if(localStorage.product != null){
  dataProduct = JSON.parse(localStorage.product);
} else {
  dataProduct = [];
}

btnCreate.onclick = function createData() {
  let products = {
    title: title.value.toLowerCase(),
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value.toLowerCase()
  }
  
  if (title.value != ""
    && price.value != ""
    && category.value != "" &&
    count.value < 50
  ) {
    if (mode == "create") {
      if (products.count > 1) {
        for (let i = 0; i < products.count; i++) {
          dataProduct.push(products);
        }
      } else {
        dataProduct.push(products);
      }
    } else {
      dataProduct[tmp] = products;
      mode = "create"
      btnCreate.innerHTML = "create"
      count.style.display = "block"
    }
    cleanInput();
    }
  
    localStorage.product = JSON.stringify(dataProduct)
  
    showData();
  }


// Make function To Clean the inputs
function cleanInput() {
    title.value =""
    price.value = ""
    taxes.value = ""
    ads.value = ""
    discount.value = ""
    total.innerHTML = ""
    count.value = ""
    category.value = ""
}
cleanInput();




// Make function To Read 
function showData() {
  getTotal();
  let table = "";
  for(let i = 0; i < dataProduct.length; i++){
    table += `
              <tr>
          <td>${i + 1}</td>
          <td>${dataProduct[i].title}</td>
          <td>${dataProduct[i].price}</td>
          <td>${dataProduct[i].taxes}</td>
          <td>${dataProduct[i].ads}</td>
          <td>${dataProduct[i].discount}</td>
          <td>${dataProduct[i].total}</td>
          <td>${dataProduct[i].count}</td>
          <td>${dataProduct[i].category}</td>
        <td><button onclick="update(${i})" id="update">update</button></td>
        <td><button onclick="deletData(${i})" id="delet">delet</button></td>
        </tr>
  `
  }
  document.getElementById("tbody").innerHTML = table
  
  let deletAll = document.getElementById("deletAll")
  if(dataProduct.length > 0){
    deletAll.innerHTML = `
    <button onclick="deletAllData()">delet All ${dataProduct.length}</button>
    `
  }else{
    deletAll.innerHTML = ""
  }
  
}
showData();



let deleteModal = document.getElementById("delete-modal");
let showMsg1 = document.getElementById("showMsg1");
let showMsg2 = document.getElementById("showMsg2");
let cancelDelete = document.getElementById("cancel-delete");
let confirmDelete = document.getElementById("confirm-delete");



let deleteAllMode = false;
let productIndex ;

// deletData
function deletData(i) {
  deleteAllMode = false;
  productIndex = i;
  deleteModal.classList.add("active");
  showMsg1.classList.add("active");
  }

// deletAll data
function deletAllData() {
  deleteAllMode = true;
  deleteModal.classList.add("active");
  showMsg2.classList.add("active");
  }

//  Confirm delete One product Or More
confirmDelete.onclick = function(){
  if(deleteAllMode === true){
    dataProduct = [];
  }else{
    dataProduct.splice(productIndex,1)
  }
  localStorage.product = JSON.stringify(dataProduct);
  showMsg1.classList.remove("active");
  showMsg2.classList.remove("active");
  deleteModal.classList.remove("active");
  showData();
}

  /* cancel delete*/
cancelDelete.onclick = function() {
  deleteModal.classList.remove("active");
  showMsg1.classList.remove("active");
  showMsg2.classList.remove("active");
}; 

// Update Product 
function update(i){
  title.value = dataProduct[i].title
  price.value = dataProduct[i].price
    taxes.value = dataProduct[i].taxes
  ads.value = dataProduct[i].ads
  discount.value = dataProduct[i].discount
  category.value = dataProduct[i].category
  getTotal();
  count.style.display = "none"
  btnCreate.innerHTML = "Update"
  mode = "update"
  tmp = i;
  window.scrollTo ({
    top: 0,
    behavior: "smooth"
  })
}




// search
let searchMode = "Title"
function getSearchMode(id){
  let search = document.getElementById("search")
  if(id == "SearchByTitle"){
    searchMode = "Title"
  } else {
    searchMode = "Category"
  }
  search.placeholder = "Search By " + searchMode
  search.focus();
}




function searchData(value) {
  let table = "";
  if(searchMode == "Title"){
    for (let i = 0; i < dataProduct.length; i++) {
      if (dataProduct[i].title.includes(value.toLowerCase() )){
        table += `
              <tr>
          <td>${i}</td>
          <td>${dataProduct[i].title}</td>
          <td>${dataProduct[i].price}</td>
          <td>${dataProduct[i].taxes}</td>
          <td>${dataProduct[i].ads}</td>
          <td>${dataProduct[i].discount}</td>
          <td>${dataProduct[i].total}</td>
          <td>${dataProduct[i].count}</td>
          <td>${dataProduct[i].category}</td>
        <td><button onclick="update(${i})" id="update">update</button></td>
        <td><button onclick="deletData(${i})" id="delet">delet</button></td>
        </tr>
  `
      }
    }
  }else{
    for (let i = 0; i < dataProduct.length; i++) {
      if (dataProduct[i].category.includes(value.toLowerCase() )) {
        table += `
              <tr>
          <td>${i}</td>
          <td>${dataProduct[i].title}</td>
          <td>${dataProduct[i].price}</td>
          <td>${dataProduct[i].taxes}</td>
          <td>${dataProduct[i].ads}</td>
          <td>${dataProduct[i].discount}</td>
          <td>${dataProduct[i].total}</td>
          <td>${dataProduct[i].count}</td>
          <td>${dataProduct[i].category}</td>
        <td><button onclick="update(${i})" id="update">update</button></td>
        <td><button onclick="deletData(${i})" id="delet">delet</button></td>
        </tr>
  `
      }
    }
  }
  document.getElementById("tbody").innerHTML = table;
}









   