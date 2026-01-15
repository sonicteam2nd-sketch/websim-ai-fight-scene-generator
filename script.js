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
const modeBrBtn = document.getElementById('mode-br');
const soloSelectors = document.getElementById('solo-selectors');
const teamSelectors = document.getElementById('team-selectors');
const brSelectors = document.getElementById('br-selectors');

const teamsContainer = document.getElementById('teams-container');
const addNewTeamBtn = document.getElementById('add-new-team-btn');
const clearTeamsBtn = document.getElementById('clear-teams-btn');

const brSelect = document.getElementById('br-select');
const addBrBtn = document.getElementById('add-to-br');
const brListDiv = document.getElementById('br-list');
const clearBrBtn = document.getElementById('clear-br-btn');

let currentMode = '1v1';
let teams = [[], []]; // Default 2 teams
let brCombatants = [];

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
const lengthLabels = ["Shrimp Sized", "Short", "Medium", "True Neutral", "Long", "Very Long", "Marathon", "ACTUAL CINEMA LENGTH", "ARE YOU EVEN GONNA READ ALL THAT???"];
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
    brSelect.innerHTML = '';
    locationSelect.innerHTML = '';

    const sortedCharacters = [...characters].sort();

    sortedCharacters.forEach(character => {
        const createOption = () => {
            const opt = document.createElement('option');
            opt.value = character;
            opt.textContent = character;
            return opt;
        };
        
        character1Select.appendChild(createOption());
        character2Select.appendChild(createOption());
        brSelect.appendChild(createOption());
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

    renderTeams();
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
    } else if (currentMode === 'team') {
        teams.forEach((team, index) => {
            const opt = document.createElement('option');
            opt.value = `team-${index}`;
            opt.textContent = `Team ${index + 1}`;
            winnerSelect.appendChild(opt);
        });
    } else if (currentMode === 'br') {
        brCombatants.forEach((char, index) => {
            const opt = document.createElement('option');
            opt.value = `br-${index}`;
            opt.textContent = char;
            winnerSelect.appendChild(opt);
        });
    }
}

// Mode switching
mode1v1Btn.addEventListener('click', () => {
    currentMode = '1v1';
    updateActiveModeBtn(mode1v1Btn);
    soloSelectors.style.display = 'flex';
    teamSelectors.style.display = 'none';
    brSelectors.style.display = 'none';
    updateWinnerOptions();
});

modeTeamBtn.addEventListener('click', () => {
    currentMode = 'team';
    updateActiveModeBtn(modeTeamBtn);
    soloSelectors.style.display = 'none';
    teamSelectors.style.display = 'flex';
    brSelectors.style.display = 'none';
    updateWinnerOptions();
});

modeBrBtn.addEventListener('click', () => {
    currentMode = 'br';
    updateActiveModeBtn(modeBrBtn);
    soloSelectors.style.display = 'none';
    teamSelectors.style.display = 'none';
    brSelectors.style.display = 'flex';
    updateWinnerOptions();
});

function updateActiveModeBtn(activeBtn) {
    [mode1v1Btn, modeTeamBtn, modeBrBtn].forEach(btn => btn.classList.remove('active'));
    activeBtn.classList.add('active');
}

function renderTeams() {
    // Save current selection values to prevent them from resetting
    const currentValues = Array.from(teamsContainer.querySelectorAll('select')).map(s => s.value);

    teamsContainer.innerHTML = '';
    teams.forEach((team, teamIndex) => {
        const teamCol = document.createElement('div');
        teamCol.className = 'team-column';
        
        let removeTeamHtml = teams.length > 2 ? `<button class="remove-team-btn" data-team-index="${teamIndex}">×</button>` : '';
        
        teamCol.innerHTML = `
            ${removeTeamHtml}
            <label>Team ${teamIndex + 1}</label>
            <div class="team-add-row">
                <select id="team-select-${teamIndex}"></select>
                <button class="small-btn add-char-btn" data-team-index="${teamIndex}">+</button>
            </div>
            <div class="team-list" id="team-list-${teamIndex}"></div>
        `;
        
        teamsContainer.appendChild(teamCol);
        
        // Populate select
        const sel = document.getElementById(`team-select-${teamIndex}`);
        [...characters].sort().forEach(char => {
            const opt = document.createElement('option');
            opt.value = char;
            opt.textContent = char;
            sel.appendChild(opt);
        });

        // Restore the selection value if it existed previously
        if (currentValues[teamIndex]) {
            sel.value = currentValues[teamIndex];
        }
        
        // Render list
        const listDiv = document.getElementById(`team-list-${teamIndex}`);
        team.forEach((char, charIndex) => {
            const div = document.createElement('div');
            div.className = 'team-member';
            div.innerHTML = `<span>${char}</span><span class="remove-char-btn" data-team-index="${teamIndex}" data-char-index="${charIndex}">×</span>`;
            listDiv.appendChild(div);
        });
    });
}

function renderBrList() {
    brListDiv.innerHTML = '';
    brCombatants.forEach((char, index) => {
        const div = document.createElement('div');
        div.className = 'team-member';
        div.innerHTML = `<span>${char}</span><span class="remove-br-btn" data-index="${index}">×</span>`;
        brListDiv.appendChild(div);
    });
}

addNewTeamBtn.addEventListener('click', () => {
    teams.push([]);
    renderTeams();
    updateWinnerOptions();
});

clearTeamsBtn.addEventListener('click', () => {
    teams = [[], []];
    renderTeams();
    updateWinnerOptions();
});

addBrBtn.addEventListener('click', () => {
    brCombatants.push(brSelect.value);
    renderBrList();
    updateWinnerOptions();
});

clearBrBtn.addEventListener('click', () => {
    brCombatants = [];
    renderBrList();
    updateWinnerOptions();
});

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-char-btn')) {
        const idx = parseInt(e.target.dataset.teamIndex);
        const sel = document.getElementById(`team-select-${idx}`);
        teams[idx].push(sel.value);
        renderTeams();
    }
    
    if (e.target.classList.contains('remove-char-btn')) {
        const tIdx = parseInt(e.target.dataset.teamIndex);
        const cIdx = parseInt(e.target.dataset.charIndex);
        teams[tIdx].splice(cIdx, 1);
        renderTeams();
    }
    
    if (e.target.classList.contains('remove-team-btn')) {
        const idx = parseInt(e.target.dataset.teamIndex);
        teams.splice(idx, 1);
        renderTeams();
        updateWinnerOptions();
    }
    
    if (e.target.classList.contains('remove-br-btn')) {
        const idx = parseInt(e.target.dataset.index);
        brCombatants.splice(idx, 1);
        renderBrList();
        updateWinnerOptions();
    }
});

// Add event listeners for character select changes to update winner options
character1Select.addEventListener('change', updateWinnerOptions);
character2Select.addEventListener('change', updateWinnerOptions);

// Generate fight scene using AI
async function generateFightScene() {
    let battleDescription = "";
    const desiredWinner = winnerSelect.value; 
    
    if (currentMode === '1v1') {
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
        battleDescription = `a fight scene between ${char1} and ${char2}`;
    } else if (currentMode === 'team') {
        const validTeams = teams.filter(t => t.length > 0);
        if (validTeams.length < 2) {
            outputDiv.innerHTML = "<p>Please add at least one character to at least two teams.</p>";
            return;
        }
        const teamStrings = teams.map((t, i) => `Team ${i+1} (${t.join(", ")})`);
        battleDescription = `a massive team battle between ${teamStrings.join(", and ")}`;
    } else if (currentMode === 'br') {
        if (brCombatants.length < 2) {
            outputDiv.innerHTML = "<p>Please add at least two combatants for the Battle Royale.</p>";
            return;
        }
        battleDescription = `a chaotic Battle Royale (free-for-all) between the following combatants: ${brCombatants.join(", ")}`;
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
        let prompt = `Write ${battleDescription}.`;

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
            case 4: lengthInstruction = "Make it 'True Neutral' length – perfectly balanced, completely moderate, and standard for a professional fight scene description."; break;
            case 5: lengthInstruction = "Make it a long, detailed fight."; break;
            case 6: lengthInstruction = "Make it a very long, extensive fight scene spanning multiple paragraphs."; break;
            case 7: lengthInstruction = "Make it an extremely long, marathon-length battle with many twists, turns, and phases."; break;
            case 8: lengthInstruction = "Make it ACTUAL CINEMA LENGTH. This should be a massive, epic screenplay-style narrative with multiple acts, deep technical descriptions, and an immense word count."; break;
            case 9: lengthInstruction = "ARE YOU EVEN GONNA READ ALL THAT??? This is the absolute maximum length possible. Write an exhaustive, multi-chapter epic. Detail every microscopic movement, every strategic thought, and every ripple in reality. This should be so long it feels like reading a full novella. Do not hold back on word count."; break;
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
        if (desiredWinner) {
            if (currentMode === '1v1') {
                const winnerName = desiredWinner === "character1" ? character1Select.value : character2Select.value;
                prompt += ` Ensure that ${winnerName} wins the fight definitively.`;
            } else if (currentMode === 'team') {
                const teamIdx = parseInt(desiredWinner.split('-')[1]);
                prompt += ` Ensure that Team ${teamIdx + 1} wins the fight definitively.`;
            } else if (currentMode === 'br') {
                const brIdx = parseInt(desiredWinner.split('-')[1]);
                prompt += ` Ensure that ${brCombatants[brIdx]} is the lone survivor and winner.`;
            }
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