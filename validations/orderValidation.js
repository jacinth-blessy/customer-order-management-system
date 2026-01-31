export const validateOrder = (data) => {
    const {product_name, quantity, price, customerId} = data;
    if(!product_name ||!quantity || !price ||!customerId) 
    {
        return 'All fields are required';
    }

    if(quantity <=0) return 'Quantity must be greater than 0';
    if(price<=0) return 'Price must be greater than 0';

    return null;
};