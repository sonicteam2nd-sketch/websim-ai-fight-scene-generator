import { characters } from './characters.js';

const character1Select = document.getElementById('character1');
const character2Select = document.getElementById('character2');
const generateButton = document.getElementById('generate-button');
const outputDiv = document.getElementById('fight-scene-output');

// Populate dropdowns
function populateDropdowns() {
    // Clear existing options to avoid duplicates on subsequent calls (though unlikely in this simple app)
    character1Select.innerHTML = '';
    character2Select.innerHTML = '';

    characters.forEach(character => {
        const option1 = document.createElement('option');
        option1.value = character;
        option1.textContent = character;
        character1Select.appendChild(option1);

        const option2 = document.createElement('option');
        option2.value = character;
        option2.textContent = character;
        character2Select.appendChild(option2);
    });

    // Set initial values (optional)
    character1Select.value = "Goku (Dragon Ball)";
    character2Select.value = "Superman (DC)";
}

// Generate fight scene
async function generateFightScene() {
    const char1 = character1Select.value;
    const char2 = character2Select.value;

    if (!char1 || !char2) {
        outputDiv.innerHTML = "<p>Please select two characters.</p>";
        return;
    }

    if (char1 === char2) {
        outputDiv.innerHTML = `<p>Both characters are the same! Maybe ${char1} fights their evil twin or a clone?</p>`;
        return;
    }

    generateButton.disabled = true;
    outputDiv.innerHTML = "<p>Generating epic fight scene...</p>";

    try {
        // Modified prompt to request violent, eventful, and long fight scene
        const prompt = `Write a very long, extremely violent, and eventful fight scene between ${char1} and ${char2}. Describe their most powerful abilities being used in brutal detail. Focus on the intense action, devastating blows, environmental destruction, and a clear, possibly gruesome, winner or conclusion. Make it feel like a climactic battle, spanning several paragraphs.`;

        const completion = await websim.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are a creative writer specializing in over-the-top, violent, and action-packed crossover fantasy/sci-fi fight scenes. Write incredibly engaging and dynamic battles between disparate characters, focusing on high stakes and visceral detail.",
                },
                {
                    role: "user",
                    content: prompt,
                },
            ],
        });

        const fightSceneText = completion.content;
        outputDiv.innerHTML = `<p>${fightSceneText.replace(/\n/g, '<br>')}</p>`;

    } catch (error) {
        console.error("Error generating fight scene:", error);
        outputDiv.innerHTML = "<p>Error generating fight scene. Please try again.</p>";
    } finally {
        generateButton.disabled = false;
    }
}

// Event listener
generateButton.addEventListener('click', generateFightScene);

// Initial population
populateDropdowns();