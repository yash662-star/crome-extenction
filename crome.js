



// let myleads=[];
// const inputEl=document.getElementById("input-el")
// const ulEl=document.getElementById("ulEl")
// const inputBtn=document.getElementById("input-btn")

// let localStorageleads=JSON.parse(localStorage.getItem("mylesds"))

// if(localStorageleads){
//     myleads=localStorageleads;
//     renderlead();
// }
// inputBtn.addEventListener("click",function(){
     
//     myleads.push(inputEl.value);
    
//      inputEl.value="";
   
//     localStorage.setItem("myleadds",JSON.stringify(myleads))
//     renderlead();
   
// });


// function renderlead(){
//     let listitems="";

//      for (let i = 0; i < myleads.length; i++){
//  listitems+= 
//  `<li>

//  <a target="_blank" href="#">
 
//  ${inputEl.value}
 
//  </a>
//  </li>`;   
//      }
//  ulEl.innerHTML+=listitems;

// };


let myleads = JSON.parse(localStorage.getItem("myleads")) || [];

let oldleads=[]

const inputEl = document.getElementById("input-el")
const ulEl = document.getElementById("ulEl")
const inputBtn = document.getElementById("input-btn")
const deletebtn=document.getElementById("deletebtn");
const localStorageLeads = JSON.parse(localStorage.getItem("myleads"))
const tabbtn=document.getElementById("savebtn");
if (localStorageLeads) {
    myleads = localStorageLeads
    render(myleads)
}


tabbtn.addEventListener("click",function(){
chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
 
 myleads.push(tabs[0].url)
    localStorage.setItem("myleads", JSON.stringify(myleads))
    render(myleads);
});
  

})


function render(leads) {
    let listitems = ""

    for (let i = 0; i < leads.length; i++) {
        listitems += `
        <li>
            <a target="_blank" href="${leads[i]}">
                ${leads[i]}
            </a>
        </li>`
    }

    ulEl.innerHTML = listitems
}


deletebtn.addEventListener("dblclick",function(){
    console.log("double clicked!")
    localStorage.clear();
    myleads=[];
    render(myleads);
})

inputBtn.addEventListener("click", function () {
    myleads.push(inputEl.value)
    inputEl.value = ""

    localStorage.setItem("myleads", JSON.stringify(myleads))
    render(myleads)
})






