// Preview uploaded photo
document.getElementById("photoUpload").addEventListener("change", function(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById("previewImage").src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});

// Add lost item to list
function addLostItem() {
    const name = document.getElementById("itemName").value;
    const desc = document.getElementById("itemDesc").value;
    const contact = document.getElementById("contactNo").value;
    const imgSrc = document.getElementById("previewImage").src;

    if (!name || !desc || !contact) {
        alert("Please fill in all fields!");
        return;
    }

    const list = document.getElementById("lostItemsList");

    const li = document.createElement("li");
    li.className = "lost-item";
    li.innerHTML = `
        <div>
            <strong>${name}</strong><br>
            ${desc}<br>
            📞 ${contact}
            ${imgSrc ? `<br><img src="${imgSrc}" width="80" style="margin-top:5px;border-radius:5px;">` : ""}
        </div>
        <button class="tick-btn" onclick="markReturned(this)">✔</button>
    `;

    list.appendChild(li);

    // Reset form
    document.getElementById("itemName").value = "";
    document.getElementById("itemDesc").value = "";
    document.getElementById("contactNo").value = "";
    document.getElementById("previewImage").src = "";
    document.getElementById("photoUpload").value = "";
}

// Mark item as returned
function markReturned(btn) {
    btn.parentElement.style.textDecoration = "line-through";
    btn.disabled = true;
    btn.style.background = "gray";
}
