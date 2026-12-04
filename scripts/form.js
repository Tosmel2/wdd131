
const products = [
    {
        id: "ind-001",
        name: "Indomie Instant Noodles",
        averagerating: 4.8
    },
    {
        id: "peak-002",
        name: "Peak Powdered Milk",
        averagerating: 4.7
    },
    {
        id: "mil-003",
        name: "Milo Chocolate Drink",
        averagerating: 4.6
    },
    {
        id: "mal-004",
        name: "Maltina Malt Drink",
        averagerating: 4.5
    },
    {
        id: "gol-005",
        name: "Golden Penny Pasta",
        averagerating: 4.4
    },
    {
        id: "dan-006",
        name: "Dangote Cement",
        averagerating: 4.3
    },
    {
        id: "mtn-007",
        name: "MTN Recharge Card",
        averagerating: 4.5
    },
    {
        id: "ora-008",
        name: "Oraimo Power Bank",
        averagerating: 4.6
    },
    {
        id: "viv-009",
        name: "Viva Detergent",
        averagerating: 4.3
    },
    {
        id: "coc-010",
        name: "Coca-Cola",
        averagerating: 4.7
    }
];



const productSelect = document.querySelector("#productName");

products.forEach((product) => {
    const option = document.createElement("option");
    option.value = product.id;
    option.textContent = product.name;
    productSelect.appendChild(option);

});


document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    document.lastModified;
