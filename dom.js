// const val3 = document.createElement("h1");
// const val = document.querySelector("a");
// document.body.insertBefore(val3,val)
// val3.innerHTML = "Flipkart";
// val.setAttribute("href", "https://www.flipkart.com/")
// val.innerHTML = "<img src  ></img> "
// val.setAttribute("target", "_main")
// let val2 = document.querySelector("img")
// val2.setAttribute("src", "https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus-44005d.svg")
// val3.setAttribute("class", " bg-red-900 text-white h-20 w-20")
// document.body.setAttribute("class", "flex")



// select and element 
const val = document.querySelector("h1");

// manipulate it 
val.innerHTML = "Karan";
val.textContent = "Karan";
val.innerText = "Karan";

// manipulate the attributes of the selected element

// adding attributes
val.setAttribute("class", "text-white bg-black");

// get attribute
console.log(val.getAttribute("class"));

// remvoing attributes
val.removeAttribute("class")

// DOM manipulation 
// create an element 
const val2 = document.createElement("h2");
val2.innerText = "Yoooo";

// show it on  web 
document.body.append(val2)

// show it before the selected element
// document.body.prepend(val2) // or
document.querySelector("body").prepend(val2)

//remove created element 
document.body.removeChild(val2)

//