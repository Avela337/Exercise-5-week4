// create a multiline string using template literals
const message = `This is line one
This is line two`
console.log(message)
// create a function that uses template literals for HTML generation
function generateHTML(data) {
    const {title,description, tags,author,date} = data;
    // const tagsHTML=tags
    // .map(tag=> `<span class="tag">#{tag}</span>`)
    // .join('');

    return `
    <article class="card">
        <header class="card-header">
            <h2 class="card-title">${title}</h2>
            <div class="card-meta">
                <span class="author">By ${author}</span>
                <time class="date">${date}</time>
            </div>
        </header>
        <div class="card-body">
            <p class="description">${description}</p>
        </div>
        <footer class="card-footer">
            <div class="tags">${tags[0]}</div>

        </footer>
    </article>
   ` ;
}

const cardData={
    title:"Template Literals in JavaScript",
    description:"A powerful ES6 feature for embedding expressions in strings.",
    tags:["JavaScript","es6","webdev"],
    author:"Avela Gxotiwe",
    date:"2026-06-08"
};
console.log(generateHTML(cardData));

document.body.innerHTML = generateHTML(cardData);
// convert regular functions to arrow functions
// function add(a,b){
//     return a+b;
// }
let add=(a,b)=> {
    return a+b;
};

//Use arrow functions with array methods

const prices =[10,20,30,40]
const salePrice=prices.map(price=>price*0.9)
console.log(salePrice) 