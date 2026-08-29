const customers = [
    {
        image: "columbina.jpg",
        name: "columbina"
    },
    {
        image: "goodsaulman.jpg",
        name: "Good saulman"
    },
    {
        image: "miku.jpg",
        name: "HatSONe miku"
    },
    {
        image: "mambo.jpg",
        name: "mambo"
    },
    {
        image: "maomao.jpg",
        name: "maomao"
    },
    {
        image: "sayori.jpg",
        name: "sayori"
    }
];


const cakes = [
    "Chocolate Cake",
    "Strawberry Cake",
    "Vanilla Cake",
    "Red Velvet Cake",
    "Blueberry Cake"
];


// RANDOM CUSTOMER
const randomCustomer =
    customers[Math.floor(Math.random() * customers.length)];


// SHOW CUSTOMER IMAGE
document.getElementById("customerImage").src =
    randomCustomer.image;


// SHOW CUSTOMER NAME
document.getElementById("customerName").textContent =
    randomCustomer.name;


// RANDOMLY CHOOSE 3 OR 4 ORDERS
const numberOfOrders =
    Math.floor(Math.random() * 2) + 3;


let orders = [];


for (let i = 0; i < numberOfOrders; i++) {

    const randomCake =
        cakes[Math.floor(Math.random() * cakes.length)];

    orders.push(randomCake);
}


// SHOW ORDERS
document.getElementById("orders").innerHTML =
    orders.map(cake => "🍰 " + cake).join("<br>");