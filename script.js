const container = document.querySelector(".container");
const container2 = document.querySelector(".container2");
const copyBtn = document.querySelector(".copy");
const deleteBtn = document.querySelector(".delete");

let currentBox;

document.addEventListener("contextmenu", (evnt) => {
    evnt.preventDefault();
})


function smallContainer(box) {
    box.contentEditable = true;
    box.addEventListener("contextmenu", (event) => {
        event.preventDefault();

        const rightSide = box.offsetWidth - event.offsetX;
        if (rightSide > 30) {
            container2.style.display = "none";
            return;
        }
        currentBox = box;
        container2.style.display = "block";
        container2.style.left = event.clientX + "px";
        container2.style.top = event.clientY + "px";
    });
}


const items = document.querySelectorAll(".item");
items.forEach((box) => smallContainer(box));


copyBtn.addEventListener("click", () => {
    const newBox = document.createElement("div");
    newBox.classList.add("item");
    newBox.innerText = currentBox.innerText;
    container.appendChild(newBox);
    smallContainer(newBox);
    container2.style.display = "none";
});


deleteBtn.addEventListener("click", () => {
    currentBox.remove();
    currentBox = null;
    container2.style.display = "none";
});


document.addEventListener("click", (event) => {
    if (
        !container2.contains(event.target) &&
        !event.target.classList.contains("item")
    ) {
        container2.style.display = "none";
    }
});