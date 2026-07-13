/* ====================================
   NSP MAX SPEED PUSH
   script.js - Part 1
   Firebase Order System
==================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";

import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyBpUW9l7viZKUyRFo3v_fmM2je8zX8ngVk",
  authDomain: "nsp-paid-push.firebaseapp.com",
  projectId: "nsp-paid-push",
  storageBucket: "nsp-paid-push.firebasestorage.app",
  messagingSenderId: "352612917848",
  appId: "1:352612917848:web:6c3966462adc388e98602d",
  measurementId: "G-RL8L2KXE03"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
/* ====================================
   Firebase Order System
==================================== */

window.placeOrder = async function(product, name, phone){

    try {

        await addDoc(collection(db, "orders"), {
            product: product,
            name: name,
            phone: phone,
            status: "Pending",
            time: new Date()
        });

        alert("Order placed successfully!");

    } catch(error) {

        console.error("Order Error:", error);
        alert("Order failed!");

    }

}

/* Copy UPI */

copyUPI = function(){

    const upi = "9755797842@fam";

    navigator.clipboard.writeText(upi);

    alert("UPI ID Copied!");

}

/* ====================================
   Admin Panel - Load Orders
==================================== */

const ADMIN_UID = "LVcZFvfnILbPGfWnEOciaTKBnzw1";

onAuthStateChanged(auth, async (user) => {

    if (user && user.uid === ADMIN_UID) {

        document.getElementById("admin").style.display = "block";
        loadOrders();

    } else {

        if(document.getElementById("admin")){
            document.getElementById("admin").style.display = "none";
        }

    }

});


async function loadOrders(){

    const ordersDiv = document.getElementById("ordersList");

    const querySnapshot = await getDocs(collection(db, "orders"));

    ordersDiv.innerHTML = "";

    querySnapshot.forEach((doc) => {

        const order = doc.data();

        ordersDiv.innerHTML += `
        <div class="order">
            <h3>${order.product}</h3>
            <p>Name: ${order.name}</p>
            <p>Phone: ${order.phone}</p>
            <p>Status: ${order.status}</p>
        </div>
        `;

    });

}

/* Slot Selection */

let selectedSlot = "";


document.querySelectorAll(".slotCard button")
.forEach(btn=>{


    btn.addEventListener("click",function(){


        selectedSlot =
        this.parentElement
        .querySelector("h3")
        .innerText;


        alert(
        "Selected Slot : "
        + selectedSlot
        );


    });


});



/* Price Calculator */

function calculatePrice(matches){

    matches = parseInt(matches) || 0;


    let price = matches * 5;


    if(matches == 10){

        price = 45;

    }


    if(matches == 20){

        price = 80;

    }


    return price;

}




/* Generate Order Code */

function generateOrderCode(){

    return "NSP-" +
    Math.floor(
        1000 +
        Math.random()*9000
    );

}



/* Order Submit */


const orderForm =
document.getElementById("orderForm");


if(orderForm){


orderForm.addEventListener(
"submit",
async function(e){


e.preventDefault();


const inputs =
this.querySelectorAll("input");


const uid =
inputs[0].value;


const ign =
inputs[1].value;


const matches =
inputs[2].value;


const mode =
this.querySelector("select")
.value;



const order = {

uid: uid,

ign: ign,

mode: mode,

matches: matches,

slot: selectedSlot,

price: calculatePrice(matches),

code: generateOrderCode(),

status: "Pending",

created:
new Date()

};



try{


await addDoc(

collection(db,"orders"),

order

);



alert(

"Order Submitted!\n\n"+

"Order Code : "
+ order.code +

"\nPrice : ₹"
+ order.price +

"\nStatus : Pending"

);



this.reset();



}

catch(error){


console.log(error);


alert(
"Order failed. Check Firebase setup."
);


}



});


}
/* ====================================
   NSP MAX SPEED PUSH
   script.js - Part 2
   Admin Panel System
==================================== */


import {

collection,
getDocs,
updateDoc,
doc

} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";



/* Admin Password */

const ADMIN_PASSWORD = "NSP@2026";



/* Hidden Admin Login */

let tapCount = 0;


const logo =
document.querySelector(".logo");


if(logo){


logo.addEventListener(
"click",
async function(){


tapCount++;


if(tapCount >= 5){


let pass =
prompt(
"Enter Admin Password"
);



if(pass === ADMIN_PASSWORD){


document
.getElementById("admin")
.style.display="block";


loadOrders();


alert(
"Welcome Admin"
);


}

else{


alert(
"Wrong Password"
);


}


tapCount=0;


}


});


}



/* Load Orders */

async function loadOrders(){


const list =
document.getElementById("ordersList");


if(!list) return;



list.innerHTML="Loading...";



const snapshot =
await getDocs(
collection(db,"orders")
);



list.innerHTML="";



snapshot.forEach((item)=>{


const order =
item.data();


const id =
item.id;



list.innerHTML += `

<div class="orderBox">

<h3>${order.code}</h3>

<p>
UID: ${order.uid}
</p>

<p>
IGN: ${order.ign}
</p>

<p>
Matches: ${order.matches}
</p>

<p>
Price: ₹${order.price}
</p>

<p>
Status:
<b>${order.status}</b>
</p>


<button onclick="changeStatus('${id}','Approved')">
Approve
</button>


<button onclick="changeStatus('${id}','Rejected')">
Reject
</button>


<button onclick="changeStatus('${id}','Completed')">
Complete
</button>


</div>

`;

});


}



/* Update Order Status */


window.changeStatus =
async function(id,status){


await updateDoc(

doc(
db,
"orders",
id
),

{

status: status

}

);



alert(
"Order "
+status
);



loadOrders();


};
/* ====================================
   NSP MAX SPEED PUSH
   script.js - Part 3
   Admin Settings
==================================== */


import {

doc,
setDoc,
getDoc

} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";



const settingsRef =
doc(db,"settings","main");



/* Load Settings */

async function loadSettings(){


const snap =
await getDoc(settingsRef);


if(snap.exists()){


const data =
snap.data();


document.getElementById("adminUPI").value =
data.upi || "";


document.getElementById("adminContact").value =
data.contact || "";


document.getElementById("adminAnnouncement").value =
data.announcement || "";


}


}




/* Save Settings */


window.saveSettings =
async function(){


const upi =
document.getElementById("adminUPI").value;


const contact =
document.getElementById("adminContact").value;


const announcement =
document.getElementById("adminAnnouncement").value;



await setDoc(

settingsRef,

{

upi:upi,

contact:contact,

announcement:announcement

}

);



alert(
"Settings Saved"
);


};




/* Admin Settings Auto Load */

const adminPanel =
document.getElementById("admin");


if(adminPanel){

loadSettings();

}
/* ====================================
   NSP MAX SPEED PUSH
   script.js - Part 4
   Language + Extra Admin Tools
==================================== */


/* Language Switch */

let english = true;

const langBtn =
document.getElementById("langBtn");


if(langBtn){

langBtn.onclick = function(){


english = !english;


if(english){


this.innerHTML = "हिन्दी";

document.title =
"NSP Max Speed Push";


}else{


this.innerHTML = "English";

document.title =
"NSP मैक्स स्पीड पुश";


alert(
"हिन्दी भाषा सक्रिय हुई।"
);


}


};

}



/* Refresh Orders Button */

window.refreshOrders = function(){

loadOrders();

alert(
"Orders Updated"
);

};




/* Footer Year */

const footer =
document.querySelector("footer p");


if(footer){

footer.innerHTML =
"© "
+ new Date().getFullYear()
+ " NSP Max Speed Push";

}