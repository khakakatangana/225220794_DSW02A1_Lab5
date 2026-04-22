function blend() {

    const surname = document.getElementById("surname").value;
    const font = document.getElementById("font").value;
    const color = document.getElementById("color").value;

    const output = document.getElementById("output");

    output.innerHTML = "";

    let positionType = document.querySelector('input[name="pos"]:checked').value;

    let letters = surname.split("");

    if (positionType === "rev") {
        letters.reverse();
    }
// The code iterates through each letter of the surname, creates a span element for each letter, and applies the selected font and color styles. Depending on the chosen position type (random or diagonal), it calculates the x and y coordinates for each letter and positions them accordingly within the output container. Finally, it appends each styled letter span to the output element, creating a visually blended representation of the surname.
    for (let i = 0; i < letters.length; i++) {

        let span = document.createElement("span");
        span.className = "letter";
        span.textContent = letters[i];

        span.style.fontFamily = font;
        span.style.color = color;
        //  The code generates random x and y coordinates for each letter if the "rand" position type is selected. If the "rand" option is not selected, it calculates the x and y coordinates based on the index of the letter, creating a diagonal arrangement. The generated coordinates are then applied to the style of each letter span, positioning them accordingly within the output container.

        let x, y;

        if (positionType === "rand") {
            x = Math.floor(Math.random() * 300);
            y = Math.floor(Math.random() * 100);
        } else {
            x = 15 * (i + 1);
            y = 15 * (i + 1);
        }
// THIS BLOCK OF CODE sets the left and top CSS properties of each letter span to position them based on the calculated x and y coordinates. The letters will either be randomly scattered within the output container or arranged diagonally, depending on the user's selection. Finally, each styled letter span is appended to the output element, creating a visually blended representation of the surname.
        span.style.left = x + "px";
        span.style.top = y + "px";

        output.appendChild(span);
    }
}