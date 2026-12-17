const getCurrentSeason = () => {
    const month = new Date().getMonth() + 1;
    if (month >= 10 || month <= 3) {
        return 'winter';
    }
    return 'summer';
};
const productForUser = (product) => {
    const obj = product.toObject();
    const stock = obj.stock;
    delete obj.stock;
    delete obj.isDeleted;
    if (stock <= 0) {
        obj.isOutOfStock = true;
    } else {
        obj.isOutOfStock = false;
    }
    if (stock > 0 && stock <= 3) {
        obj.stockLeft = stock;
    } else {
        obj.stockLeft = null;
    }
    return obj;
};
module.exports = { getCurrentSeason, productForUser };
