import { characters } from './characters.js';

// --- DOM Elements ---
const character1Select = document.getElementById('character1');
const character2Select = document.getElementById('character2');
const generateButton = document.getElementById('generate-button');
const outputDiv = document.getElementById('fight-scene-output');

// --- Preference Elements ---
const includeDialogueCheckbox = document.getElementById('include-dialogue');
const dialogueOptionsDiv = document.getElementById('dialogue-options');
const profanityToggle = document.getElementById('profanity-toggle');
const unhingedToggle = document.getElementById('unhinged-toggle');
const humorDarknessSlider = document.getElementById('humor-darkness');
const humorDarknessValueSpan = document.getElementById('humor-darkness-value');

const violenceLevelSlider = document.getElementById('violence-level');
const violenceValueSpan = document.getElementById('violence-value');
const lengthSlider = document.getElementById('length-slider');
const lengthValueSpan = document.getElementById('length-value');
const winnerSelect = document.getElementById('winner-select');
const modelTypeSelect = document.getElementById('model-type');

// --- Constants ---
const violenceLabels = ["Not A Scratch", "Mild", "Moderate", "Intense", "Extreme", "Brutal", "OH GREAT HEAVENS"];
const lengthLabels = ["Shrimp Sized", "Short", "Medium", "Long", "Very Long", "Marathon", "ACTUAL CINEMA LENGTH"];
const humorLabels = ["Light & Playful", "Sarcastic & Witty", "One Liners", "Edgy & Dark", "South Park Humor"];

// --- Event Listeners for Preferences ---
violenceLevelSlider.addEventListener('input', () => {
    violenceValueSpan.textContent = violenceLabels[violenceLevelSlider.value - 1];
});

lengthSlider.addEventListener('input', () => {
    lengthValueSpan.textContent = lengthLabels[lengthSlider.value - 1];
});

includeDialogueCheckbox.addEventListener('change', () => {
    dialogueOptionsDiv.style.display = includeDialogueCheckbox.checked ? 'block' : 'none';
});

humorDarknessSlider.addEventListener('input', () => {
    humorDarknessValueSpan.textContent = humorLabels[humorDarknessSlider.value - 1];
});

// --- Functions ---

// Populate dropdowns with characters
function populateDropdowns() {
    // Clear existing options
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

    // Set initial values
    character1Select.value = "Goku (Dragon Ball)";
    character2Select.value = "Superman (DC)";

    // Update winner select options based on current character selections
    updateWinnerOptions();

    // Initialize slider value displays
    violenceValueSpan.textContent = violenceLabels[violenceLevelSlider.value - 1];
    lengthValueSpan.textContent = lengthLabels[lengthSlider.value - 1];
}

// Update winner select options dynamically
function updateWinnerOptions() {
    const char1 = character1Select.value;
    const char2 = character2Select.value;

    winnerSelect.innerHTML = '<option value="">AI Decides</option>'; // Default option

    if (char1) {
        const option1 = document.createElement('option');
        option1.value = "character1";
        option1.textContent = char1;
        winnerSelect.appendChild(option1);
    }
    if (char2) {
        const option2 = document.createElement('option');
        option2.value = "character2";
        option2.textContent = char2;
        winnerSelect.appendChild(option2);
    }
}

// Add event listeners for character select changes to update winner options
character1Select.addEventListener('change', updateWinnerOptions);
character2Select.addEventListener('change', updateWinnerOptions);

// Generate fight scene using AI
async function generateFightScene() {
    const char1 = character1Select.value;
    const char2 = character2Select.value;
    const desiredWinner = winnerSelect.value; // Get the selected winner option

    const includeDialogue = includeDialogueCheckbox.checked;
    const violenceLevel = parseInt(violenceLevelSlider.value); // Get numerical value
    const lengthLevel = parseInt(lengthSlider.value); // Get numerical value
    const modelType = modelTypeSelect.value;

    if (!char1 || !char2) {
        outputDiv.innerHTML = "<p>Please select two characters.</p>";
        return;
    }

    if (char1 === char2) {
        outputDiv.innerHTML = `<p>Both characters are the same! Maybe ${char1} fights their evil twin or a clone?</p>`;
        return;
    }

    // Disable button and show loading message
    generateButton.disabled = true;
    outputDiv.innerHTML = "<p>Generating epic fight scene...</p>";

    try {
        // Construct prompt based on preferences
        let prompt = `Write a fight scene between ${char1} and ${char2}.`;

        // Add violence level detail
        const violenceDescription = violenceLabels[violenceLevel - 1].toLowerCase();
        prompt += ` The violence level should be ${violenceDescription}.`;
        // Add specific instruction for the highest level
        if (violenceLevel === 7) {
             prompt += ` Do not hold back on describing the violence, injuries, and environmental destruction. Push the intensity to the absolute limit. Describe devastating and gruesome impacts.`;
        } else if (violenceLevel === 1) {
             prompt += ` The characters should not receive a single scratch. They should dodge everything or have invincible defenses, making the fight more about flair than damage.`;
        } else {
            prompt += ` Describe abilities and impacts with detail appropriate for this level.`;
        }

        // Add length detail
        const lengthDescription = lengthLabels[lengthLevel - 1].toLowerCase();
        let lengthInstruction = "";
        switch(lengthLevel) {
            case 1: lengthInstruction = "Make it extremely short, like a 'shrimp sized' snippet. Just a few sentences or a very brief summary."; break;
            case 2: lengthInstruction = "Make it short and concise."; break;
            case 3: lengthInstruction = "Make it a medium-length battle."; break;
            case 4: lengthInstruction = "Make it a long, detailed fight."; break;
            case 5: lengthInstruction = "Make it a very long, extensive fight scene spanning multiple paragraphs."; break;
            case 6: lengthInstruction = "Make it an extremely long, marathon-length battle with many twists, turns, and phases."; break;
            case 7: lengthInstruction = "Make it ACTUAL CINEMA LENGTH. This should be a massive, epic screenplay-style narrative with multiple acts, deep technical descriptions, and an immense word count. Push the length to the absolute maximum allowed."; break;
        }
        prompt += ` ${lengthInstruction}`;


        // Add dialogue preference
        if (includeDialogue) {
            prompt += ` Include dialogue where appropriate, showing their personalities and reactions during the fight.`;
            
            const profanity = profanityToggle.checked;
            const unhinged = unhingedToggle.checked;
            const humorLevel = parseInt(humorDarknessSlider.value);

            if (profanity) {
                prompt += ` The characters are allowed to use strong profanity and insults.`;
            } else {
                prompt += ` Keep the dialogue relatively clean, avoid heavy swearing.`;
            }

            if (unhinged) {
                prompt += ` The dialogue and interactions should be completely unhinged, chaotic, and perhaps slightly nonsensical or uncomfortably intense.`;
            }

            const humorDescription = humorLabels[humorLevel - 1];
            prompt += ` The humor and tone of the dialogue should be ${humorDescription}.`;
            if (humorLevel === 5) {
                prompt += ` This means offensive, satirical, extremely dark, and socially boundary-pushing humor reminiscent of South Park.`;
            } else if (humorLevel === 3) {
                prompt += ` Focus on snappy, classic action-movie one-liners and quips.`;
            }
        } else {
            prompt += ` Do NOT include any dialogue. Focus solely on the action and description.`;
        }

        // Add winner preference
        if (desiredWinner === "character1") {
            prompt += ` Ensure that ${char1} wins the fight definitively.`;
        } else if (desiredWinner === "character2") {
            prompt += ` Ensure that ${char2} wins the fight definitively.`;
        } else {
            // If AI decides, just ensure there's a clear winner
            prompt += ` Conclude the scene with a clear winner stated explicitly.`;
        }

        // Add model type logic to simulate speed/complexity
        if (modelType === "fast") {
            prompt += ` Use a fast-paced, punchy writing style with short sentences and rapid-fire action.`;
        } else if (modelType === "slow") {
            prompt += ` Use a slow, methodical pace, describing the weight of every movement, the tactical thinking of the combatants, and the intricate details of their powers.`;
        } else if (modelType === "very-slow") {
            prompt += ` Use an extremely detailed, almost scientific level of description. Deeply explore the physics, the internal monologues, the atmospheric shifts, and the high-concept lore behind every single interaction.`;
        }

        // Add general instructions for tone and detail
        prompt += ` Focus on intense action, devastating blows, environmental destruction, and a clear winner or conclusion. Make it feel like a climactic battle.`;

        // Call AI API
        const completion = await websim.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are a creative writer specializing in over-the-top, violent, and action-packed crossover fantasy/sci-fi fight scenes. Write incredibly engaging and dynamic battles between disparate characters, focusing on high stakes and visceral detail. Always end with a clear winner.",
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
        // Re-enable button
        generateButton.disabled = false;
    }
}

// --- Initial Setup ---

// Event listener for the generate button
generateButton.addEventListener('click', generateFightScene);

// Populate dropdowns when the page loads
populateDropdowns();