let sceneNumber = 1;

let image = document.getElementById("forestImage");
let story = document.getElementById("story");
let button = document.getElementById("nextButton");
let endMessage = document.getElementById("endMessage");

function advanceScene() {

    if (sceneNumber == 1) {
        image.src = "forest2.jpg";
        story.textContent = "You move deeper in. The trees close around you. The light grows thin. Jamie encourages you to seek the One Piece.";
        sceneNumber++;
    }

    else if (sceneNumber == 2) {
        image.src = "forest3.jpg";
        story.textContent = "You have reached the heart of the forest. It is very quiet here. Jiya sees a treasure in the center of the grove.";
        sceneNumber++;
    }

    else if (sceneNumber == 3) {
        endMessage.textContent = "There is nowhere left to go. You sit down among the roots and listen to Genesis' story.";
        endMessage.classList.remove("hidden");
        button.disabled = true;
    }
}

button.addEventListener("click", advanceScene);