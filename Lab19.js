let book = {
  title: "451°F",
  author: {
    firstName: "Ray",
    lastName: "Bradbury",
    birthYear: 1920,
    nationality: "American",
  },
  year: 1953,
  pages: 256,
  publisher: "Simon & Schuster",
  getInfo: function () {
    return `Name of the book: ${this.title}, author: ${this.author.firstName} ${this.author.lastName}, birth year: ${this.author.birthYear}, nationality: ${this.author.nationality}, year of publishing: ${this.year}, number of pages: ${this.pages}, publisher: ${this.publisher}.`;
  },
  isModern: function () {
    return this.year > 2000
      ? "Ця книга є сучасною."
      : "Ця книга не є сучасною.";
  },
};

let bookCopy = Object.assign({}, book);
bookCopy.title = "451°F (Anniversary Edition)";
bookCopy.pages = 300;
bookCopy.year = 2012;

console.log("genre" in book);

for (let key in book) {
  console.log(`${key}: ${book[key]}`);
}

console.log(Object.keys(book));
console.log(Object.values(book));

console.log(book.getInfo());
console.log(book.isModern());

console.log(bookCopy.getInfo());
console.log(bookCopy.isModern());
