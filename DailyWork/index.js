console.log("Hello World Start");

//  const p1 = fetch("https://api.github.com/users");
// //  console.log(p1);

// //fullfilled,reject
// const p2 = p1.then((response)=>{
//     return response.json();
// });
// p2.then((response)=>{
//     console.log(response);
// });
// console.log("Hello world End");


// const p1 = new Promise((resolve,reject)=>{
//     resolve("Hello");
// })
// console.log(p1);

// const p1 = new Promise((resolve,reject)=>{
//     // reject("Hello");
//     resolve({
//         name: "Rohit",
//         age: 30,

//     });
// })
p1.then((response)=>{
    console.log(response);
}).catch((error)=>{
    console.log(error);

})




fetch("https://api.github.com/users")
.then((response) => {
    console.log(response);
    if(!response.ok)
    {
        throw new Error("Something went wrong");
    }
    return response.json();
})
.then((data) => {
    // console.log(data);
    const parent = document.getElementById("first");
    for(let i = 0;i<data.length;i++){
    const image = document.createElement("img");
    image.src = data[i].avatar_url;
    image.style.height = "200px";
    image.style.width = "200px";

    parent.appendChild(image);
      }
})

.catcth((error) => {
    const parent = document.getElementById("first");
    parent.textContent = error.message;
});



  const j1 ={ 
    name: "Rohit",
    age: 24,
    address: "Pune"
  }

  //convert to json

  const jsonFormate = JSON.stringify(j1);
  console.log(jsonFormate);

const jsonFormate = `{
    "name": "Rohit",
    "age": 24,
    "address": "Pune"
}`;

//java script object
const jsObject = JSON.parse(jsonFormate);
console.log(jsObject);