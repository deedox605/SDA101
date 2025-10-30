const title = document.getElementById("main-title");
const paragraphs = document.getElementsByClassName("content");
const container = document.getElementById("container");

console.log(container.parentElementlement);
console.log(container.childern);
console.log(container.firstElementChild);

title.textContent = "Welcome to the DOM Practice!";
paragraphs[0].style.color = "green";

document.getElementById("addElementBtn").addEventListener("click", () => {
  const newPara = document.createElement("p");
  newPara.textContent = "New paragraph added!";
  newPara.classList.add("highlight");
  container.appendChild(newPara);
});

document.getElementById("addElementBtn").addEventListener("click", () => {
    const lastChild = container.lastElementChild;
    if (lastChild && lastChild.tagName === "p") {
        container.removeChild(lastchild);
    }
}); 