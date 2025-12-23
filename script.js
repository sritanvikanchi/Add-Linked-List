const list1 = [2, 4, 3];   // 342
const list2 = [5, 6, 4];   // 465

const list1Div = document.getElementById("list1");
const list2Div = document.getElementById("list2");
const resultDiv = document.getElementById("result");
const carryText = document.getElementById("carryText");

function createList(list, container) {
    container.innerHTML = "";
    list.forEach(val => {
        const node = document.createElement("div");
        node.className = "node";
        node.textContent = val;
        container.appendChild(node);
    });
}

createList(list1, list1Div);
createList(list2, list2Div);

async function startVisualization() {
    resultDiv.innerHTML = "";
    carryText.textContent = "";

    let carry = 0;
    const nodes1 = list1Div.children;
    const nodes2 = list2Div.children;

    for (let i = list1.length - 1; i >= 0; i--) {
        nodes1[i].classList.add("active");
        nodes2[i].classList.add("active");

        let sum = list1[i] + list2[i] + carry;
        let digit = sum % 10;
        carry = Math.floor(sum / 10);

        carryText.textContent = 'Carry = ${carry}';

        await sleep(1000);

        const resultNode = document.createElement("div");
        resultNode.className = "node result-node";
        resultNode.textContent = digit;
        resultDiv.prepend(resultNode);

        nodes1[i].classList.remove("active");
        nodes2[i].classList.remove("active");

        await sleep(500);
    }

    if (carry > 0) {
        const carryNode = document.createElement("div");
        carryNode.className = "node result-node";
        carryNode.textContent = carry;
        resultDiv.prepend(carryNode);
    }

    carryText.textContent = "Addition Completed ✔";
}

//function startVisualization() {
    //alert("Start Visualization is working!");
//}
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}