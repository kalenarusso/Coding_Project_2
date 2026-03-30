//step3

let fetchProductsThen = () => {
fetch("https://www.course-api.com/javascript-store-products")
    .then(response => response.json())
    .then(products => {
        console.log('Fetched products:', products);
    })
    .catch(error => {
        console.error('Error fetching products:', error);
    });
};

//step4
let fetchProductsAsync = async () => {
    try {
        const response = await fetch("https://www.course-api.com/javascript-store-products");
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
    handleError(error);
    }
};

//step5
function displayProducts(products) {
    const featuredProducts = products.slice(0,5);

    featuredProducts.forEach((product) => {
        const { name, price, image } = product.fields;
        const imgageUrl = image[0].url;

        const productCard = document.createElement('h1');
        productCard.classList.add('product-card');

        const img = document.createElement('img');
        img.src = imgageUrl;
        img.alt = name;

        const productName = document.createElement('h2');
        productName.textContent = name;

        const priceTag = document.createElement('p');
        priceTag.textContent = `$${price / 100}`;

        productCard.append(img, productName, priceTag);
        document.getElementById('products-container').appendChild(productCard);
    });
};

//step6
function handleError(error) {
    console.error(`An error occurred: ${error.message}`);
}

//step7
fetchProductsThen();
fetchProductsAsync();