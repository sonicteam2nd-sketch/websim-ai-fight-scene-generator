import { characters } from './characters.js';
import { locations } from './locations.js';

// --- DOM Elements ---
const character1Select = document.getElementById('character1');
const character2Select = document.getElementById('character2');
const locationSelect = document.getElementById('location-select');
const generateButton = document.getElementById('generate-button');
const outputDiv = document.getElementById('fight-scene-output');

const mode1v1Btn = document.getElementById('mode-1v1');
const modeTeamBtn = document.getElementById('mode-team');
const soloSelectors = document.getElementById('solo-selectors');
const teamSelectors = document.getElementById('team-selectors');

const team1Select = document.getElementById('team1-select');
const team2Select = document.getElementById('team2-select');
const addTeam1Btn = document.getElementById('add-to-team1');
const addTeam2Btn = document.getElementById('add-to-team2');
const team1ListDiv = document.getElementById('team1-list');
const team2ListDiv = document.getElementById('team2-list');

let currentMode = '1v1';
let team1 = [];
let team2 = [];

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
    team1Select.innerHTML = '';
    team2Select.innerHTML = '';
    locationSelect.innerHTML = '';

    characters.forEach(character => {
        const createOption = () => {
            const opt = document.createElement('option');
            opt.value = character;
            opt.textContent = character;
            return opt;
        };
        
        character1Select.appendChild(createOption());
        character2Select.appendChild(createOption());
        team1Select.appendChild(createOption());
        team2Select.appendChild(createOption());
    });

    locations.forEach(location => {
        const opt = document.createElement('option');
        opt.value = location === "AI Decides (Random)" ? "" : location;
        opt.textContent = location;
        locationSelect.appendChild(opt);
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
    winnerSelect.innerHTML = '<option value="">AI Decides</option>'; // Default option

    if (currentMode === '1v1') {
        const char1 = character1Select.value;
        const char2 = character2Select.value;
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
    } else {
        const option1 = document.createElement('option');
        option1.value = "character1";
        option1.textContent = "Team 1";
        winnerSelect.appendChild(option1);

        const option2 = document.createElement('option');
        option2.value = "character2";
        option2.textContent = "Team 2";
        winnerSelect.appendChild(option2);
    }
}

// Mode switching
mode1v1Btn.addEventListener('click', () => {
    currentMode = '1v1';
    mode1v1Btn.classList.add('active');
    modeTeamBtn.classList.remove('active');
    soloSelectors.style.display = 'flex';
    teamSelectors.style.display = 'none';
    updateWinnerOptions();
});

modeTeamBtn.addEventListener('click', () => {
    currentMode = 'team';
    modeTeamBtn.classList.add('active');
    mode1v1Btn.classList.remove('active');
    soloSelectors.style.display = 'none';
    teamSelectors.style.display = 'flex';
    updateWinnerOptions();
});

function renderTeamLists() {
    team1ListDiv.innerHTML = '';
    team1.forEach((char, index) => {
        const div = document.createElement('div');
        div.className = 'team-member';
        div.innerHTML = `<span>${char}</span><span class="remove-btn" data-team="1" data-index="${index}">×</span>`;
        team1ListDiv.appendChild(div);
    });

    team2ListDiv.innerHTML = '';
    team2.forEach((char, index) => {
        const div = document.createElement('div');
        div.className = 'team-member';
        div.innerHTML = `<span>${char}</span><span class="remove-btn" data-team="2" data-index="${index}">×</span>`;
        team2ListDiv.appendChild(div);
    });
}

addTeam1Btn.addEventListener('click', () => {
    team1.push(team1Select.value);
    renderTeamLists();
});

addTeam2Btn.addEventListener('click', () => {
    team2.push(team2Select.value);
    renderTeamLists();
});

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-btn')) {
        const team = e.target.dataset.team;
        const index = parseInt(e.target.dataset.index);
        if (team === '1') team1.splice(index, 1);
        else team2.splice(index, 1);
        renderTeamLists();
    }
});

// Add event listeners for character select changes to update winner options
character1Select.addEventListener('change', updateWinnerOptions);
character2Select.addEventListener('change', updateWinnerOptions);

// Generate fight scene using AI
async function generateFightScene() {
    let char1, char2;
    const desiredWinner = winnerSelect.value; 
    
    if (currentMode === '1v1') {
        char1 = character1Select.value;
        char2 = character2Select.value;
        if (!char1 || !char2) {
            outputDiv.innerHTML = "<p>Please select two characters.</p>";
            return;
        }
        if (char1 === char2) {
            outputDiv.innerHTML = `<p>Both characters are the same! Maybe ${char1} fights their evil twin or a clone?</p>`;
            return;
        }
    } else {
        if (team1.length === 0 || team2.length === 0) {
            outputDiv.innerHTML = "<p>Please add at least one character to each team.</p>";
            return;
        }
        char1 = "Team 1 (" + team1.join(", ") + ")";
        char2 = "Team 2 (" + team2.join(", ") + ")";
    }

    const includeDialogue = includeDialogueCheckbox.checked;
    const violenceLevel = parseInt(violenceLevelSlider.value); // Get numerical value
    const lengthLevel = parseInt(lengthSlider.value); // Get numerical value
    const modelType = modelTypeSelect.value;
    const location = locationSelect.value;

    // Disable button and show loading message
    generateButton.disabled = true;
    outputDiv.innerHTML = "<p>Generating epic fight scene...</p>";

    try {
        // Construct prompt based on preferences
        let prompt = `Write a fight scene between ${char1} and ${char2}.`;

        if (location) {
            prompt += ` The battle takes place at: ${location}. Incorporate the environment and its specific features into the choreography.`;
        }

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
            prompt += ` Ensure that ${currentMode === '1v1' ? char1 : 'Team 1'} wins the fight definitively.`;
        } else if (desiredWinner === "character2") {
            prompt += ` Ensure that ${currentMode === '1v1' ? char2 : 'Team 2'} wins the fight definitively.`;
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