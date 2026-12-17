const makeSlug = (text) => {
    let slug = text.trim().toLowerCase();
    slug = slug.split(' ').join('-');
    return slug;
};
module.exports = makeSlug;
