function productNames(arr){
    return arr.map(product => product.product);
}



console.log(productNames([
  {product:"Laptop",price:1000},
  {product:"Phone",price:500}
 ]));