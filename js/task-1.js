
const listItems = document.querySelectorAll(".item");

const numOfCategories = listItems.length;
console.log(`Number of categories: ${numOfCategories}`);

listItems.forEach(item => {
    const headers = item.querySelector("h2").textContent;
    console.log(`Category: ${headers}`);
    const liElem = item.querySelectorAll("li").length;
    console.log(`Elements: ${liElem}`);
});










