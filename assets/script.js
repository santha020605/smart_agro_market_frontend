function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}
function toggleFarmerLogin() {
    const form = document.getElementById("form1");
    form.style.display = (form.style.display === "none") ? "block" : "none";

}
function toggleConsumerLogin() {
    const form = document.getElementById("form2");
    form.style.display = (form.style.display === "none") ? "block" : "none";

}
function toggleNGOLogin() {
    const form = document.getElementById("form3");
    form.style.display = (form.style.display === "none") ? "block" : "none";

}
function toggleFarmerRegister() {
    const form = document.getElementById("form4");
    form.style.display = (form.style.display === "none") ? "block" : "none";

}
function toggleConsumerRegister() {
    const form = document.getElementById("form5");
    form.style.display = (form.style.display === "none") ? "block" : "none";

}
function toggleNGORegister() {
    const form = document.getElementById("form6");
    form.style.display = (form.style.display === "none") ? "block" : "none";

}
function toggleNotification() {
    const form = document.getElementById("notifyList");
    form.style.display = (form.style.display === "none") ? "grid" : "none";

}

const apiUrl = "http://localhost:8080";

function registerFarmer() {
    const farmer = {
        name: document.getElementById("farmerName").value,
        phone: document.getElementById("farmerPhone").value,
        password: document.getElementById("password").value
    };

    fetch(`${apiUrl}/farmer/register`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(farmer)
        }
    ).then(res => res.json())
        .then(data => {
            localStorage.setItem("farmerId", data.id);
            localStorage.setItem("farmerName",data.name);
            window.location.href = "/portals/farmer_portal.html";
        })
        .catch(err => alert("Error occured."))
}
function registerNGO() {
    const ngoData = {
        name: document.getElementById("ngoRegisterName").value,
        contact: document.getElementById("ngoMobile").value,
        location: document.getElementById("ngoAddress").value
    };

    fetch(`${apiUrl}/ngo/register`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(ngoData)
        }
    ).then(res => res.json())
        .then(data => {
            localStorage.setItem("ngoId", data.id);
            localStorage.setItem("ngoName",data.name);
            window.location.href = "/portals/ngo_portal.html";
        })
        .catch(err => alert("Error occured."))
}
function loginFarmer() {
    const data = {
        phone: document.getElementById("farmerPhoneLogin").value,
        password: document.getElementById("farmerPasswordLogin").value
    };

    fetch(`${apiUrl}/farmer/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
        .then(res => res.json())
        .then(farmer => {

            if (!farmer) {
                alert("Invalid login")
                return;
            }

            localStorage.setItem("farmerId", farmer.id);
            localStorage.setItem("farmerName", farmer.name);

            window.location.href = "/portals/farmer_portal.html";
        })
        .catch(err =>
            alert("Invalid Credentials")
        )
}
function loginNGO() {
    const data = {
        name: document.getElementById("ngoName").value,
        contact: document.getElementById("ngoPhone").value
    };

    fetch(`${apiUrl}/ngo/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
        .then(res => res.json())
        .then(ngo => {

            if (!ngo) {
                alert("Invalid login")
                return;
            }

            localStorage.setItem("ngoId", ngo.id);
            localStorage.setItem("ngoName", ngo.name);

            window.location.href = "/portals/ngo_portal.html";
        })
        .catch(err =>
            alert("Invalid Credentials")
        )
}

function loginConsumer() {
    const data = {
        phone: document.getElementById("consumerPhoneLogin").value,
        password: document.getElementById("consumerPasswordLogin").value
    };

    fetch(`${apiUrl}/consumer/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
        .then(res => res.json())
        .then(consumer => {

            if (!consumer) {
                alert("Invalid login")
                return;
            }

            localStorage.setItem("consumerId", consumer.id);
            localStorage.setItem("consumerName", consumer.name);

            window.location.href = "/portals/buyer_portal.html";
        })
        .catch(err =>
            alert("Invalid Credentials")
        )
}

function addProduct(event) {
    const farmerId = localStorage.getItem("farmerId");
    const data = {
        name: document.getElementById("productName").value,
        category: document.querySelector('input[name="category"]:checked').value,
        quantity: document.getElementById("quantity").value,
        basePrice: document.getElementById("basePrice").value,
        farmerId: farmerId

    };

    fetch(`${apiUrl}/products/addProduct`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
        .then(res => res.json())
        .then(data => {
            alert("Product added successfully ");
            event.preventDefault();
            loadProducts(farmerId);
        });
}

function initFarmerPortal() {
    const farmerId = localStorage.getItem("farmerId");
    localStorage.setItem("userId",farmerId);
    localStorage.setItem("portalType","FARMER");
    if (!farmerId) {
        window.location.href = "index.html";
        return;
    }

    document.getElementById("farmerdisplayName").innerText = localStorage.getItem("farmerName") + " 🍂";
    loadProducts(farmerId);
    loadSoldedProducts(farmerId);
    loadBuyersRequests(farmerId);
    loadNotifications(farmerId, "FARMER")
}

function initBuyerPortal() {


    const buyerId = localStorage.getItem("consumerId");
    const buyerName = localStorage.getItem("consumerName");
    localStorage.setItem("userId",buyerId);
    localStorage.setItem("portalType","BUYER");

    document.getElementById("buyer-display").innerText = "Welcome ! " +buyerName;
    loadAllProducts(buyerId);
    
    purchasedProducts(buyerId);
    loadNotifications(buyerId, "BUYER");
}

function initNGOPortal(){


    const NGOId = localStorage.getItem("ngoId");
    localStorage.setItem("userId",NGOId);
    localStorage.setItem("portalType","NGO");

    loadDonatedProducts(NGOId);
    getDonatedNgoProducts(NGOId);
    loadNotifications(NGOId, "NGO");
}



function loadProducts(farmerId) {
    fetch(`${apiUrl}/products/getMyProducts/${farmerId}`)
        .then(res => res.json())
        .then(product => {
           renderFarmerProducts(product);
            
        }
    );
}

function loadSoldedProducts(farmerId){

    fetch(`${apiUrl}/farmer/sold-products/${farmerId}`)
    .then(res => res.json())
    .then(results => {
        renderSoldedProductLists(results);
    });

}

function renderFarmerProducts(products) {

    let farmerProducts = `
    <table class="tableOfProducts1">
    <hr>
        <tr style="color:var(--accent-dark);">
            <th>Name</th>
            <th>Total Qty</th>
            <th>Remaining Qty</th>
            <th>Base Price</th>
            <th>Status</th>
            <th>Current Price</th>
            <th>Action</th>
        </tr>
    `;


    products.forEach(p => {
        let action = "";

        if(p.status === "NOT STARTED" || p.status === "AVAILABLE" || p.status === "IN PROGRESS" || p.status === "PARTIALLY SOLD" || p.status === "UNSOLD"){ 
            if(p.status === "NOT STARTED"){
               action +=`<button class="requestBtn" onclick="deleteProduct(${p.id})" style="background-color:red;">Remove⚠️</a>`; 
            }
            if(p.status === "AVAILABLE" || p.status === "UNSOLD" || p.status === "PARTIALLY SOLD"){
            action += `<button class="requestBtn" id="${p.id}-buyBtn" onclick="sendToNgo(${p.id})">SEND NGO</button>`; 
            }

        farmerProducts += `
        <tr>
           <td>${p.name}</td>
           <td>${p.quantity} Kg</td>
           <td>${p.remainingQuantity ? p.remainingQuantity : p.quantity} Kg</td>
           <td>₹${p.basePrice}</td>
           <td>${formatStatus(p.status)}</td>
           <td>${p.highestPrice ? "₹" + p.highestPrice : "-"}</td>
           <td>${action}</td>

        </tr>
        `;
    }
    });

    farmerProducts += `</table>`;
    document.getElementById("farmerProducts-header").innerHTML = farmerProducts;
}

function deleteProduct(id){

    const confirmDel = confirm("Are you want to remove this product ?");

    if(confirmDel){
    fetch(`${apiUrl}/products/${id}`,{
        method : "DELETE"
    }).then(res => {
        if(res.ok){
           confirm("Deleted Sucessfully please relogin");
           window.location.href = "index.html";
        }
    }
    );
    } 
    return;

}

function renderSoldedProductLists(results) {

    let container = "";
    container += `<table class="tableOfProducts4">
        <tr style="color:var(--primary);">
            <th style="border-bottom: 2px solid;">Name</th>
            <th style="border-bottom: 2px solid;">Solded</th>
            <th style="border-bottom: 2px solid;">Remaining</th>
            <th style="border-bottom: 2px solid;">Status</th>
            <th style="border-bottom: 2px solid;">Buyers</th>
            <th style="border-bottom: 2px solid;">Total Price</th>
        </tr>
    `;
    results.forEach(p => {

        let remains ="";
        if(p.status === "SOLD"){
            remains +=`${p.remainingQuantity ? p.remainingQuantity : 0}`;
        }
        else{
            remains +=`${p.remainingQuantity ? p.remainingQuantity : p.totalQuantity}`;
        }

 
        const buyersInfo = p.buyers.map(b => `<div>${b.buyerName} (${b.buyerPhone})</div>`).join(" ");
        const totalPrice = p.buyers.map(b => `<div>₹${b.price* b.allocatedQuantity} (${b.allocatedQuantity}Kg)</div>`).join(" ");

        // ✅ Extract buyer phones
        const buyerPhones = p.buyers.map(b => b.buyerPhone).join(", ");
        container += ` <tr>
           <td style="border-bottom: 2px solid;">${p.productName}</td>
           <td style="border-bottom: 2px solid;">${p.remainingQuantity ? p.totalQuantity - p.remainingQuantity : p.totalQuantity} Kg</td>
           <td style="border-bottom: 2px solid;">${remains} Kg</td>
           <td style="border-bottom: 2px solid;">${formatStatus(p.status)}</td>
           <td style="border-bottom: 2px solid;"><span>${buyersInfo}</span></td>
           <td style="border-bottom: 2px solid;">${totalPrice}</td>
           
        </tr>
       `;

    });
    container += `</table>`;

    document.getElementById("productsTable").innerHTML = container;
}

function formatStatus(status) {

    if (status === "NOT STARTED") {
        return "⏳ Not Started";
    }
    if (status === "IN PROGRESS") return "🔄 Auction In Progress";
    if (status === "AVAILABLE") return "🛒Available"
    if (status === "SOLD") return "✅ Sold";
    if (status === "DONATED") return "🤍 DONATED";
    if (status === "PARTIALLY SOLD") return "✔️ Partially Sold";
    if (status === "UNSOLD") return "❌ Not Sold";
}

function formatTime(time) {

    return new Date(time).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
    });
}


let auctionProductsLists = [];
let visible1 = 2;



function loadAllProducts(buyerId) {

    fetch(`${apiUrl}/products/allProducts`)
        .then(res => res.json())
        .then(data => {

            auctionProductsLists = data;
            renderProducts(data,buyerId);
            renderAuctionProducts(); 
            
        });
}
// function loadAllProducts() {

//     const container1 = document.getElementById("auctionsProducts");
//     container1.innerHTML = "";

//     fetch(`${apiUrl}/products/allProducts`)
//         .then(res => res.json())
//         .then(data => {

//             auctionProductsLists = data;

//             renderAuctionProducts();

//             let output = `
//         <table class="tableOfProducts">
//             <tr style="color:var(--accent-dark);">
//                 <th>Name</th>
//                 <th>Category</th>
//                 <th>Quantity</th>
//                 <th>Base Price(per kg)</th>
//                 <th>Status</th>
//                 <th>Current Bid</th>
//                 <th>Action</th>
//                 <th>Timer</th>
//             </tr>
//         `;
//             data.forEach(p => {
//                 let action = "";
//                 let timer = "";

//                 if (p.status === "UNSOLD") {
//                     return;
//                 }
//                 if (p.status === "IN PROGRESS") {
//                     action = `
//                 <button class="bidingBtn" onclick="bidNow(${p.id})">Bid</button>`;
//                     container1.innerHTML += `
//         <div class="auction-info">
//             <div class="users"><span style="color:var(--accent-dark);">Product </span>: ${p.name}</div>
//             <div class="users"><span style="color:var(--accent-dark);">Category</span> : ${p.category}</div>
//             <div class="users"><span style="color:var(--accent-dark);">Base Price</span> : ₹${p.basePrice.toLocaleString('en-IN')}</div>
//             <div class="users"><span style="color:var(--accent-dark);">Quantity </span>:  ${p.quantity} KG</div>
//             <div class="users"><span style="color:var(--accent-dark);">FamerId </span>:  ${p.farmerId}</div>
//             <div class="users"><span style="color:var(--accent-dark);">Highest Price</span> :  ${p.highestPrice ? "₹" + p.highestPrice.toLocaleString('en-IN') : "-"}</div>
//             <div class="users"><span style="color:var(--accent-dark);">Auction Start Time </span>: ${formatTime(p.auctionStartTime)}</div>

//             <div class="actions">
//                 <input type="number" placeholder="Enter Bid Amount" id="bid-${p.id}">
//                 <input type="number" placeholder="Enter Quantity" id="quantity-${p.id}">

//                 <button class="act-btn" id="btn1" >Bid now</button>
//             </div>
//         </div>
//         `;


//                 }
//                 if (p.status === "NOT STARTED") {
//                     timer = `<p id="timer-${p.id}">Loading...</p>`;
//                     action = "NOT STARTED";
//                 }


//                 output += `
//             <tr>
//                <td>${p.name}</td>
//                <td>${p.category}</td>
//                <td>${p.quantity}Kg</td>
//                <td>₹${p.basePrice}</td>
//                <td>${formatStatus(p.status)}</td>
//                <td>${p.highestPrice ? "₹" + p.highestPrice : " - "}</td>
//                <td>${action}</td> 
//                <td>${timer}</td>
//             `;
//             });
//             output += `</table>`
//             document.getElementById("product-header").innerHTML = output;

//         });

// }


function renderProducts(data,buyerId) {


    let output = `
    <table class="tableOfProducts">
        <tr style="color:var(--accent-dark);">
            <th>Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Base Price</th>
            <th>Status</th>
            <th>Current Price</th>
            <th>Action</th>
        </tr>
    `;


    data.forEach(p => {

        if (p.status === "UNSOLD" || p.status === "SOLD" || p.status === "DONATED") return;

        let action = "";
        let timer = "";

        if (p.status === "IN PROGRESS") {
            action = `<a  style="text-decoration:none; font-weight:bold;color:var(--accent-dark); text-shadow:0 0 20px blue;" href="#bid-${p.id}">Bid now</a>`;
        }

        if (p.status === "NOT STARTED") {
            timer = `<p id="timer-${p.id}">Loading...</p>`;
            action = "-";
        }

        if(p.status === "AVAILABLE" || p.status === "PARTIALLY SOLD"){
            action = `<button class="requestBtn" id="${p.id}-buyBtn" onclick="askQunatityAndBuy(${p.id},${p.farmerId},${buyerId},${p.remainingQuantity})">Contact</button>`;
        }

        output += `
        <tr>
           <td>${p.name}</td>
           <td>${p.category}</td>
           <td>${p.remainingQuantity}</td>
           <td>₹${p.basePrice}</td>
           <td>${formatStatus(p.status)}</td>
           <td>${p.highestPrice ? "₹" + p.highestPrice : "-"}</td>
           <td>${action}</td>
        </tr>
        `;
    });

    output += `</table>`;
    document.getElementById("product-header").innerHTML = output;
}

function askQunatityAndBuy(productId, farmerId, buyerId, availableQuantity){

    let quantity = prompt("Enter quantity in KG :");

    if(quantity === null){
        return;
    }

    if(isNaN(quantity) || quantity<=0 || quantity>availableQuantity){
        alert("Please enter valid quantity");
        return;
    }

    buyProduct(productId, farmerId, buyerId, quantity);

}

function buyProduct(productId, farmerId, buyerId, quantity){
    const data = {
        buyerId : buyerId,
        productId : productId,
        farmerId : farmerId,
        quantity : quantity
    };

    fetch(`${apiUrl}/consumer/buyNow`,{
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify(data)
    })
    .then(res => res.json())
    .then(msg => {
        console.log(msg);
        alert("Request sent to the farmer");
    });
    document.getElementById(`${productId}-buyBtn`).style.display = "none";

}

function placeBid(event,productId) {
    event.preventDefault();
    const buyerId = localStorage.getItem("consumerId");
    const bidAmount = document.getElementById(`bid-${productId}`).value;
    const quantity = document.getElementById(`quantity-${productId}`).value;
    

    const bidData = {
        productId: productId,
        buyerId: buyerId,
        auctionPrice: bidAmount,
        quantity: quantity
    };

    fetch(`${apiUrl}/auctions/place`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bidData)
    })
        .then(res => res.text())
        .then(msg => {
            alert(msg);
            loadAllProducts();
        });
}

function registerConsumer() {
    const consumer = {
        name: document.getElementById("consumerName").value,
        phone: document.getElementById("consumerPhone").value,
        shopName: document.getElementById("shopName").value,
        address: document.getElementById("shopAddress").value,
        password: document.getElementById("consumerpassword").value
    };

    fetch(`${apiUrl}/consumer/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(consumer)
    })
        .then(res => res.json())
        .then(data => {
            localStorage.setItem("consumerId", data.id);
            localStorage.setItem("consumerName",data.name);
            window.location.href = "/portals/buyer_portal.html";
        })
        .catch(err => alert("Error Occured"));
}


/* <div class="auction-info">
            <div class="users"><span style="color:var(--accent-dark);">Product </span>: ${a.name}</div>
            <div class="users"><span style="color:var(--accent-dark);">Category</span> : ${p.category}</div>
            <div class="users"><span style="color:var(--accent-dark);">Base Price</span> : ₹${p.basePrice.toLocaleString('en-IN')}</div>
            <div class="users"><span style="color:var(--accent-dark);">Quantity </span>:  ${p.quantity} KG</div>
            <div class="users"><span style="color:var(--accent-dark);">Status </span>:  ${formatStatus(p.status)}</div>
            <div class="users"><span style="color:var(--accent-dark);">Highest Price</span> :  ${p.highestPrice ? "₹" + p.highestPrice.toLocaleString('en-IN') : "-"}</div>
            <div class="users"><span style="color:var(--accent-dark);">Auction Start Time </span>: ${formatTime(p.auctionStartTime)}</div>

            <div class="actions">
                <input type="number" placeholder="Enter Bid Amount" id="bid-${p.id}">
                <input type="number" placeholder="Enter Quantity" id="Quantity-${p.id}">

                <button class="act-btn" id="btn1" >Bid now</button>
            </div>
        </div> */




function renderAuctionProducts() {
    const container1 = document.getElementById("auctionsProducts");
    container1.innerHTML = "";
    auctionProductsLists.forEach(p => {
        if (p.status === "IN PROGRESS") {
            document.getElementById("no-auction").style.display = "none";
            container1.innerHTML += `
        <div class="auction-info">
            <div class="users"><span style="color:var(--accent-dark);">Product </span>: ${p.name}</div>
            <div class="users"><span style="color:var(--accent-dark);">Category</span> : ${p.category}</div>
            <div class="users"><span style="color:var(--accent-dark);">Base Price</span> : ₹${p.basePrice.toLocaleString('en-IN')}</div>
            <div class="users"><span style="color:var(--accent-dark);">Quantity </span>:  ${p.quantity} KG</div>
            <div class="users"><span style="color:var(--accent-dark);">Status </span>:  ${formatStatus(p.status)}</div>
            <div class="users"><span style="color:var(--accent-dark);">Highest Price</span> :  ${p.highestPrice ? "₹" + p.highestPrice.toLocaleString('en-IN') : "-"}</div>
            <div class="users"><span style="color:var(--accent-dark);">Auction Start Time </span>: ${formatTime(p.auctionStartTime)}</div>
            
            <form onsubmit="placeBid(event, ${p.id})">
            <div class="actions">
                <input type="number" placeholder="Enter Bid Amount" id="bid-${p.id}"  max="${p.highestPrice + 5}" required>
                <input type="number" placeholder="Enter Quantity" id="quantity-${p.id}" required>
                <button class="act-btn" type="submit" id="btn1">Bid now</button>
                </div>
            </form>
            
        </div>
        `;
        }

    });
}
function searchProduct(){
    let name = document.getElementById("searchValue").value;
    
    if(name.trim() === ""){
        loadAllProducts();
        return;
    }

    fetch(`${apiUrl}/products/search?name=${name}`)
    .then(res => res.json())
    .then(data =>{
        renderProducts(data);
    });
}

function purchasedProducts(buyerId){

    const container2 = document.getElementById("purchasedProducts");
    container2.innerHTML = "";
    fetch(`${apiUrl}/consumer/purchased/${buyerId}`)
    .then(res => res.json())
    .then(data => {
        renderPurchasedProducts(data);
    });
}

function renderPurchasedProducts(data){

    let purchased = `
    <table class="tableOfProducts3">
        <tr style="color:var(--primary); font-size:0.8">
            <th>Name</th>
            <th>Purchased Quantity</th>
            <th>Price</th>
            <th>Total price</th>
            <th>Farmer Contact</th>
        </tr>
    `;


    data.filter(Boolean).forEach(p => {

        if (p.status === "UNSOLD" || p === null) return;

        purchased += `
        <tr>
           <td>${p.productName}</td>
           <td>${p.allocatedQuantity} Kg</td>
           <td>₹${p.price}/Kg</td>
           <td>₹${p.price*p.allocatedQuantity}</td>
           <td>${p.farmerPhone}</td>
        </tr>
        `;
    });

    purchased += `</table>`;
    document.getElementById("purchasedProducts").innerHTML = purchased;
}

function loadDonatedProducts(ngoId){

    fetch(`${apiUrl}/ngo/getProducts`)
    .then(res => res.json())
    .then(data => {
        renderDonatedProducts(data,ngoId);
});
}

function renderDonatedProducts(data,ngoId){
    let unsoldProducts = `
    <table class="tableOfProducts">
        <tr style="color:var(--accent-dark);">
            <th>Product ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Action</th>
        </tr>
        <tr>
        <td><hr></td>
        <td><hr></td>
        <td><hr></td>
        <td><hr></td>
        <td><hr></td>
        <td><hr></td>
        </tr>
    `;

    data.forEach(p =>{
        unsoldProducts += `
        <tr>
           <td>${p.id}</td>
           <td>${p.name}</td>
           <td>${p.category}</td>
           <td>${p.remainingQuantity} Kg</td>
           <td>₹${p.basePrice}</td>
           <td><button class="requestBtn" id="${p.id}-request" onclick="askQunatityAndRequest(${p.id}, ${p.farmerId}, ${ngoId}, ${p.availableQuantity})">Request</button> </td>
        </tr>
        `;
    });
    unsoldProducts +=`</table>`;
    document.getElementById("unsoldProduct").innerHTML = unsoldProducts;

}

let buyerRequestsList = [];
function loadBuyersRequests(farmerId){

    fetch(`${apiUrl}/farmer/buyerRequests/${farmerId}`)
    .then(res => res.json())
    .then(requests =>{
        buyerRequestsList = requests;
        renderBuyerRequests();
    });
}

function renderBuyerRequests(){


    const container1 = document.getElementById("productsRequests");
    container1.innerHTML = "";
    buyerRequestsList.forEach(p => {
        if(p.status === "PENDING"){
        container1.innerHTML += `
        <div class="auction-info2" id="${p.id}-request">
            <div class="users"><span style="color:var(--accent-dark);">Product ID </span>: ${p.productId}</div>
            <div class="users"><span style="color:var(--accent-dark);">Product </span>: ${p.productName}</div>
            <div class="users"><span style="color:var(--accent-dark);">Requested Quantity</span> : ${p.requestedQuantity} KG</div>
            <div class="users"><span style="color:var(--accent-dark);">Buyer Name</span> : ${p.buyerName}</div>
            <div class="users"><span style="color:var(--accent-dark);">Buyer Phone</span>:${p.buyerPhone} </div>

            
            <form onsubmit="sellNow(${p.id})">
            <div class="actions">
                <button class="act-btn" type="submit" id="btn1">Contacted</button>
                </div>
            </form>
            
        </div>
        `;
        }
        if(p.status === "REQUEST PENDING"){
        container1.innerHTML += `
        <div class="auction-info3" id="${p.id}-donateRequest">
            <div class="users"><span style="color:red;">Product ID </span>: ${p.productId}</div>
            <div class="users"><span style="color:red;">Product </span>: ${p.productName}</div>
            <div class="users"><span style="color:red;">Quantity</span> : ${p.requestedQuantity} KG</div>
            <div class="users"><span style="color:red;">NGO Name</span> : ${p.buyerName}</div>
            <div class="users"><span style="color:red;">NGO Phone</span>:${p.buyerPhone} </div>

            
            <form onsubmit="donateNow(${p.id})">
            <div class="actions">
                <button class="act-btn3" type="submit" id="btn3">Donated🤍</button>
                </div>
            </form>
            
        </div>
        `;
        }
    });
    
}

function sellNow(requestedId){

    fetch(`${apiUrl}/farmer/sellNow/${requestedId}`,{
        method : "POST",
        headers : {"Content-Type":"application/json"},
        body : JSON.stringify()
    })
    .then(res => res.text())
    .then(msg =>{
        alert(msg);
        document.getElementById(`${requestedId}-request`).style.display = "none";
        renderBuyerRequests();
    })

}
function donateNow(requestedId){

    fetch(`${apiUrl}/farmer/donateNow/${requestedId}`,{
        method : "POST",
        headers : {"Content-Type":"application/json"},
        body : JSON.stringify()
    })
    .then(res => res.text())
    .then(msg =>{
        alert(msg);
        document.getElementById(`${requestedId}-donateRequest`).style.display = "none";
        renderBuyerRequests();
    })

}

function sendToNgo(productId){

    const confirmMsg = confirm("Are you sure you want to send this product to NGO ?");

    if(confirmMsg){
         fetch(`${apiUrl}/farmer/sendNgo/${productId}`,{
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify()
    })
    .then(res => res.text())
    .then(msg =>{
        alert(msg);
    })
    }
    return;
   

}
function askQunatityAndRequest(productId, farmerId, ngoId, availableQuantity){

    let quantity = prompt("Enter quantity in KG :");

    if(quantity === null){
        return;
    }

    if(isNaN(quantity) || quantity<=0 || quantity>availableQuantity){
        alert("Please enter valid quantity");
        return;
    }

    requestProduct(productId, farmerId, ngoId, quantity);

}
function requestProduct(productId,farmerId,ngoId,quantity){
    const data = {
        buyerId : ngoId,
        productId : productId,
        farmerId : farmerId,
        quantity : quantity
    };

    fetch(`${apiUrl}/ngo/requestProduct`,{
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify(data)
    })
    .then(res => res.json())
    .then(msg => {
        console.log(msg);
        alert("Request sent to the farmer");
    });
    document.getElementById(`${productId}-request`).style.display = "none";

}

function loadNotifications(userId, portalType){

    fetch(`${apiUrl}/notification/${userId}/${portalType}`)
    .then(response => response.json())
    .then(data =>{
        document.getElementById("count").innerText = data.length;

        let output = "";

        if(data.length === 0){
            output = `<p>No Notifications</p>`;
        }
        else{
            data.forEach(n =>{
                output += `
                <div class="messageCard">
                    <h4 style="color:var(--bg-cream);">${n.title}</h4>
                    <p>${n.message}</p>
                    <small>${formatTime(n.createdAt)}</small>
                </div>
                `;
            });
        }

        document.getElementById("notifyList").innerHTML = output;
    });
}

function getDonatedNgoProducts(ngoId){

    fetch(`${apiUrl}/ngo/getDonated/${ngoId}`,{
        method : "POST",
        headers : {"Content-Type":"application/json"},
        body : JSON.stringify()
    })
    .then(res => res.json())
    .then(data =>{
        renderDonatedNgoProducts(data);
    });

}

function renderDonatedNgoProducts(data){
    let ngoProducts = `
    <table class="tableOfProducts3">
        <tr style="color:red; font-size:0.8">
            <th>Name</th>
            <th>Purchased Quantity</th>
            <th>Price</th>
            <th>Total price</th>
            <th>Farmer Contact</th>
        </tr>
    `;


    data.forEach(p => {

        if (p.status === "UNSOLD") return;

        ngoProducts += `
        <tr>
           <td>${p.productName}</td>
           <td>${p.allocatedQuantity} Kg</td>
           <td>₹${p.price}/Kg</td>
           <td>₹${p.price*p.allocatedQuantity}</td>
           <td>${p.farmerPhone}</td>
        </tr>
        `;
    });

    ngoProducts += `</table>`;
    document.getElementById("ngoDonatedProducts").innerHTML = ngoProducts;
}
