
// app that is made by me

let ti=document.querySelector(".f2")
let inc=document.querySelector(".s2")
let ex=document.querySelector(".s4")
let tod=document.querySelector(".tod")
let inp = document.querySelector(".i1")
let inpp=document.querySelector(".i2")
let bu=document.querySelector(".bu")
let f=document.querySelector("form")
// let dl=document.querySelector(".dl")

let amount = 0
let expense = 0

function updateBalance() {
     let total = 20000 + amount;
     if(total < 0){
        ti.style.color="red"
    } else{
        ti.style.color="black"
        
    }
    let akri = total - (expense)
   
    ti.textContent =`${akri}` ; // ti is your total balance element (.f2)
}

updateBalance()

f.addEventListener("submit",(e)=>{
e.preventDefault()

let is = true

if(inp.value.trim() === "" || inpp.value.trim() === ""){
    // return alert("enter value first")
    is = false
}
else if(inpp.value != Number(inpp.value)){
    is = false
    // return alert("enter number here")
}

var sign = "+" 
if(inpp.value > 0){
    sign = "+"

}else{
    sign = "-"
    
}
if(is=== false){
    const box = document.createElement("div");
    box.className = "box"; // add class
    
    // Step 3: Create button
    
    // Step 4: Create first span
    const span1 = document.createElement("span");
    span1.className = "pehla";
    span1.textContent = inp.value;
    
    // Step 5: Create second span
    const span2 = document.createElement("span");
    span2.className = "dosra";  
    
    if(inpp.value > 0){
        span2.style.color="green"
    }else{
        span2.style.color="red"
        
    }
    
    span2.textContent = `${sign}${Math.abs(inpp.value)}`;
    
    const btn = document.createElement("button");
    // btn.className = "dl";
    btn.textContent = "x";
    btn.addEventListener("click",()=>{
        box.classList.add("visible")
    })
    // Step 6: Append all inside main div
    box.appendChild(btn);
    box.appendChild(span1);
    box.appendChild(span2);
    
    tod.append(box)
  

    
}


if(inpp.value > 0){
    let value = Number(inpp.value)
    amount += value 
    inc.textContent = amount 
    inc.style.color="green" 
}
else if(inpp.value < 0){
    let value = Number(inpp.value)
    expense +=Math.abs(value) 
    ex.textContent = expense 
    ex.style.color="red" 
}

f.reset()
updateBalance()
})
tod.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
        const box = e.target.parentElement; // parent div of button
        const valueText = box.querySelector(".dosra").textContent;
        // const value = Number(valueText.replace(/[^0-9]/g, '')); // remove + or - sign
      const value =  Number(Math.abs(valueText))

        // update totals
        if (valueText.startsWith("+")) {
            amount -= value;
            inc.textContent = amount;
        } else if(valueText.startsWith("-")){
            expense -= value;
            ex.textContent = expense;
        }
    }
 
            // box.remove(); // remove box from DOM
            updateBalance()
            // ti.textContent=total
});
  