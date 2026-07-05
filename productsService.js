const products = [];
let nextId = 1;

function getAllProducts() {
  return products;
}

function getProductById(id) {
  return products.find((product) => product.id === Number(id));
}

function createProduct(data) {
  const product = {
    id: nextId++,
    name: data.name,
    price: data.price
  };

  products.push(product);
  return product;
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct
};
