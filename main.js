// const form = document.querySelector("form");
// const inputs = document.querySelectorAll("input");
// const displayData = document.querySelector(".show-data");

// let data = [];
// let update = null;

// function SabmitHandler(event) {
//   event.preventDefault();
//   let title = inputs[0].value;
//   let decription = inputs[1].value;

//   if (!title&&!decription) {
//     alert('Please enter values');
//     return
//   }

//   if (update == null) {
//     data.push({ title, decription });
//   } else {
//     console.log("update");
//     // edit()
//     data.splice(update, 1, {
//       title: inputs[0].value,
//       decription: inputs[1].value,
//     });
//     update = null;
//     document.querySelector(".add-btn").textContent = "Add";
//   }
// // clear inputs value
// inputs[0].value = '';
// inputs[1].value = '';
//   // show data function
//   ShowData();
// }

// // display data
// function ShowData() {
//   console.log(data);
//   displayData.innerHTML = "";

//   // data.forEach((ele,ind)=>{
//   data.forEach(({ title, decription }, ind) => {
//     // console.log(ele)
//     // const {title,decription} = ele
//     displayData.innerHTML += `
//     <h1>${title}</h1>
//     <p>${decription || "des"}</p>
//     <button onclick="remove(${ind})">Remove</button>
//     <button onclick="edit(${ind})">Edit</button>
//     `;
//   });
// }

// // delete data
// function remove(ind) {
//   data.splice(ind, 1);
//   // let updatedata=data.filter((ele,index)=>index !=ind);
//   // console.log(updatedata)
//   // console.log(data)
//   // data = updatedata;
//   ShowData();
// }

// // edit fuction
// function edit(ind) {
//   update = ind;
//   document.querySelector(".add-btn").textContent = "Update";
//   inputs[0].value = data[ind].title;
//   inputs[1].value = data[ind].decription;
// }

// form.addEventListener("submit", SabmitHandler);

// let hello = document.querySelector('.hello');

// let btn = document.querySelector('.class-btn');

// const html = document.querySelector('html')

// btn.onclick = ()=>{
//   console.log()
//   if(html.className=='dark'){
//     html.classList.replace('dark','light');
//   }else{
//     html.classList.replace('light','dark');
//   }
// }

// btn.style.border = '5px solid green'
// // btn.setAttribute('style','background:red')

// const section = document.querySelector('section');

// // section.innerHTML = '<h1>Hello</h1>'

// let h1 = document.createElement('h1');
// h1.textContent = 'hello';
// h1.className = 'hello'

// section.append(h1)

// async js

// task - complet
// task 2

const displayProducts = document.querySelector(".products");

// async function  fetchApi(){
//     try{
//         const response =await fetch('https://dummyjson.com/products');
//         const {products} = await response.json();
//         console.log(products);
//

//     }catch(error){
//         console.log(error)

//     }
// }

// promisess
// function  fetchApi(){
//      const response =    fetch('https://dummyjson.com/products').then((res)=>{
//             return res.json()
//         })

//         response.then((result)=>{
//             console.log(result)
//         }).catch((error)=>{
//             console.log(error)
//         })
// }

// fetchApi();

// let a = 10;

// let b = 20;

// [a,b] = [b,a];

// console.log('a',a,'b',b)

// data types
// oprator
// variables
// fucntion
// DOM
// scoping
// hoisting
// array
// objects
// array method
// asyncronus
// promisses
// callback
// template litreles

// number
// boolean
// string
// undefiend
// null

// !
// ===
// ==
// <
// >
// 5++
// ++5
// 5**
// 5--

// let
// const
// var

//

// {
// var a = 10;

// let b = 20;

// }

// console.log(a)

// function Clutter(){
//     return 100
// }

// console.log(Clutter())

// const Clutter = ()=>{

// }

const displayHtml = document.querySelector(".products");

let productsData = [];
let updatedata = productsData;

let total_record;
let page_data = 4;
let show_page;
let page = 0;

async function fetApiData() {
  const response = await fetch("https://dummyjson.com/products");
  const { products } = await response.json();
  productsData = products;
  updatedata = productsData.slice(page, page_data);
  total_record = productsData.length;
  show_page = Math.ceil(total_record / page_data);
  displayButtons();
  displayData();
}
fetApiData();

// console.log(show_page)

// display data
let stringData = "";
function displayData() {
  stringData = '';
  updatedata.forEach((element) => {
    const { title, description, price, thumbnail } = element;
    stringData += ` <div class="product-card">
    <div class="product-image">
      <img src="${thumbnail}" alt="${title}">
    </div>

    <div class="product-content">
      <h2>${title}</h2>
      <p class="description">${description}</p>

      <div class="product-bottom">
        <span class="price">₹${price}</span>
      </div>
    </div>
  </div>
`;
    displayHtml.innerHTML = stringData;
  });
}

// display page buttons

function displayButtons() {
  // console.log(show_page);
  for (let i = 1; i <= show_page; i++) {
    document.querySelector(".btns").innerHTML +=
      `<button class="pagination" onclick='showdatahandler(${i})'>${i}</button>`;
  }
}


// pagination data showing display

function showdatahandler(ind) {
    page = ind;
    console.log(ind,'page')
  let start_index = (page - 1) * page_data;
  let end_index = page * page_data;
   updatedata = productsData.slice(start_index, end_index);
   displayData()
}






