
let input = document.getElementById("input");
let btn = document.getElementsByClassName("btn")[0];
let h2 = document.getElementsByTagName("h2")[0];
let imgBox = document.getElementsByClassName("img-box")[0];

let images = [];
let loaded = 0;

input.addEventListener("change", function() {

    let file = input.files;

    images = [];
    loaded = 0;
    imgBox.innerHTML = "";
    btn.disabled = true;

    if (file.length === 0) {
        return alert("Please select an image");
    }

    for (let i = 0; i < file.length; i++) {

        let reader = new FileReader();

        reader.onload = function() {

            images[i] = reader.result;
            loaded++;

            if (loaded === file.length) {
                btn.disabled = false;
            }
        };

        reader.readAsDataURL(file[i]);
    }
});

btn.addEventListener("click", function() {

    if (images.length === 0) {
        return alert("Please select an image first");
    }

    h2.innerText = "Your previews are";

    imgBox.innerHTML = "";

    for (let i = 0; i < images.length; i++) {

        let img = document.createElement("img");

        img.src = images[i];
        img.style.width = "300px";
        img.style.height = "200px";
        img.style.objectFit = "contain";

        imgBox.appendChild(img);
    }

});
