
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}

function join(button) {
    button.innerText = "Joined ✓";
    button.disabled = true;
}

function interest(button) {
    button.innerText = "Interested ✓";
}

function addPost() {
    const text = document.getElementById("postText").value.trim();

    if (!text) {
        alert("Please write something first!");
        return;
    }

    const post = document.createElement("div");
    post.className = "entry";
    post.textContent = "Student: " + text;

    document.getElementById("postList").prepend(post);
    document.getElementById("postText").value = "";
}

function addItem() {
    const name = document.getElementById("itemName").value.trim();
    const price = document.getElementById("itemPrice").value;

    if (!name || !price || Number(price) < 0) {
        alert("Enter a valid item name and price.");
        return;
    }

    const item = document.createElement("div");
    item.className = "entry";
    item.textContent = name + " — ₹" + price;

    document.getElementById("itemList").prepend(item);

    document.getElementById("itemName").value = "";
    document.getElementById("itemPrice").value = "";
}

function reportItem() {
    const name = document.getElementById("lostItem").value.trim();
    const place = document.getElementById("lostPlace").value.trim();
    const type = document.getElementById("lostType").value;

    if (!name || !place) {
        alert("Please enter the item and location.");
        return;
    }

    const report = document.createElement("div");
    report.className = "entry";
    report.textContent = type + ": " + name + " — " + place;

    document.getElementById("lostList").prepend(report);

    document.getElementById("lostItem").value = "";
    document.getElementById("lostPlace").value = "";
}

function askQuestion() {
    const question = document.getElementById("questionText").value.trim();

    if (!question) {
        alert("Please enter your question.");
        return;
    }

    const entry = document.createElement("div");
    entry.className = "entry";
    entry.textContent = "Student question: " + question;

    document.getElementById("questionList").prepend(entry);
    document.getElementById("questionText").value = "";
}