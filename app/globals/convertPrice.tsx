export const convertPrice = (priceString:string) =>{
    return parseFloat(priceString.replace(/[^0-9.-]+/g, ""))
};