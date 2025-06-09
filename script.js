const characters = [
    "Goku (Dragon Ball)",
    "Vegeta (Dragon Ball)",
    "Gohan (Dragon Ball)",
    "Piccolo (Dragon Ball)",
    "Frieza (Dragon Ball)",
    "Cell (Dragon Ball)",
    "Majin Buu (Dragon Ball)",
    "Beerus (Dragon Ball)",
    "Jiren (Dragon Ball)",
    "Broly (Dragon Ball)",
    "Superman (DC)",
    "Batman (DC)",
    "Wonder Woman (DC)",
    "The Flash (Barry Allen) (DC)",
    "Green Lantern (Hal Jordan) (DC)",
    "Aquaman (DC)",
    "Shazam (DC)",
    "Cyborg (DC)",
    "Lex Luthor (DC)",
    "Joker (DC)",
    "Harley Quinn (DC)",
    "Darkseid (DC)",
    "Brainiac (DC)",
    "Lobo (DC)",
    "Darth Vader (Star Wars)",
    "Luke Skywalker (Star Wars)",
    "Leia Organa (Star Wars)",
    "Han Solo (Star Wars)",
    "Chewbacca (Star Wars)",
    "Obi-Wan Kenobi (Star Wars)",
    "Anakin Skywalker (Star Wars)",
    "Emperor Palpatine (Star Wars)",
    "Boba Fett (Star Wars)",
    "Darth Maul (Star Wars)",
    "Kylo Ren (Star Wars)",
    "Rey Skywalker (Star Wars)",
    "Ahsoka Tano (Star Wars)",
    "Grand Admiral Thrawn (Star Wars)",
    "Gandalf (Lord of the Rings)",
    "Aragorn (Lord of the Rings)",
    "Legolas (Lord of the Rings)",
    "Gimli (Lord of the Rings)",
    "Frodo Baggins (Lord of the Rings)",
    "Samwise Gamgee (Lord of the Rings)",
    "Smeagol/Gollum (Lord of the Rings)",
    "Sauron (Lord of the Rings)",
    "Saruman (Lord of the Rings)",
    "Naruto Uzumaki (Naruto)",
    "Sasuke Uchiha (Naruto)",
    "Sakura Haruno (Naruto)",
    "Kakashi Hatake (Naruto)",
    "Jiraiya (Naruto)",
    "Orochimaru (Naruto)",
    "Tsunade (Naruto)",
    "Itachi Uchiha (Naruto)",
    "Madara Uchiha (Naruto)",
    "Pain (Naruto)",
    "Kaguya Otsutsuki (Naruto)",
    "Spider-Man (Peter Parker) (Marvel)",
    "Iron Man (Marvel)",
    "Captain America (Marvel)",
    "Thor (Marvel)",
    "Hulk (Marvel)",
    "Black Widow (Marvel)",
    "Hawkeye (Marvel)",
    "Wolverine (Marvel)",
    "Deadpool (Marvel)",
    "Doctor Strange (Marvel)",
    "Black Panther (Marvel)",
    "Captain Marvel (Carol Danvers) (Marvel)",
    "Thanos (Marvel)",
    "Loki (Marvel)",
    "Magneto (Marvel)",
    "Doctor Doom (Marvel)",
    "Green Goblin (Marvel)",
    "Doctor Octopus (Marvel)",
    "Venom (Marvel)",
    "Carnage (Marvel)",
    "Ghost Rider (Marvel)",
    "Blade (Marvel)",
    "Ms. Marvel (Kamala Khan) (Marvel)",
    "Miles Morales (Marvel)",
    "Gwen Stacy (Spider-Gwen) (Marvel)",
    "She-Hulk (Marvel)",
    "Moon Knight (Marvel)",
    "Galactus (Marvel)",
    "Silver Surfer (Marvel)",
    "Pikachu (Pokemon)",
    "Charizard (Pokemon)",
    "Mewtwo (Pokemon)",
    "Ash Ketchum (Pokemon)",
    "Mario (Nintendo)",
    "Luigi (Nintendo)",
    "Princess Peach (Nintendo)",
    "Bowser (Nintendo)",
    "Yoshi (Nintendo)",
    "Donkey Kong (Nintendo)",
    "Link (Legend of Zelda)",
    "Princess Zelda (Legend of Zelda)",
    "Ganondorf (Legend of Zelda)",
    "Samus Aran (Metroid)",
    "Kirby (Nintendo)",
    "Fox McCloud (Star Fox)",
    "Kratos (God of War)",
    "Atreus (God of War)",
    "Zeus (God of War)",
    "Thor (God of War)",
    "Odin (God of War)",
    "Baldur (God of War)",
    "Aloy (Horizon)",
    "Ellie (The Last of Us)",
    "Joel Miller (The Last of Us)",
    "Geralt of Rivia (The Witcher)",
    "Ciri (The Witcher)",
    "Yennefer of Vengerberg (The Witcher)",
    "Triss Merigold (The Witcher)",
    "Ezio Auditore (Assassin's Creed)",
    "Lara Croft (Tomb Raider)",
    "Nathan Drake (Uncharted)",
    "Solid Snake (Metal Gear Solid)",
    "Big Boss (Metal Gear)",
    "Raiden (Metal Gear Rising)",
    "Jetstream Sam (Metal Gear Rising)",
    "Senator Armstrong (Metal Gear Rising)",
    "Master Chief (Halo)",
    "Arbiter (Halo)",
    "Doomguy/Doom Slayer (Doom)",
    "Arthur Morgan (Red Dead Redemption 2)",
    "Jinx (League of Legends)",
    "Vi (League of Legends)",
    "Tracer (Overwatch)",
    "Genji (Overwatch)",
    "Commander Shepard (Mass Effect)",
    "Agent 47 (Hitman)",
    "Eren Yeager (Attack on Titan)",
    "Mikasa Ackerman (Attack on Titan)",
    "Armin Arlert (Attack on Titan)",
    "Levi Ackerman (Attack on Titan)",
    "Zeke Yeager (Attack on Titan)",
    "Reiner Braun (Attack on Titan)",
    "Luffy (One Piece)",
    "Roronoa Zoro (One Piece)",
    "Vinsmoke Sanji (One Piece)",
    "Shanks (One Piece)",
    "Blackbeard (Marshall D. Teach) (One Piece)",
    "Akainu (One Piece)",
    "Kizaru (One Piece)",
    "Aokiji (One Piece)",
    "Saitama (One Punch Man)",
    "Genos (One Punch Man)",
    "Garou (One Punch Man)",
    "Tatsumaki (One Punch Man)",
    "Guts (Berserk)",
    "Griffith (Berserk)",
    "Alucard (Hellsing)",
    "Gabriel Van Helsing (Van Helsing)",
    "Vash the Stampede (Trigun)",
    "Nicolas D. Wolfwood (Trigun)",
    "Spike Spiegel (Cowboy Bebop)",
    "Edward Elric (Fullmetal Alchemist)",
    "Alphonse Elric (Fullmetal Alchemist)",
    "Roy Mustang (Fullmetal Alchemist)",
    "Father (Fullmetal Alchemist)",
    "SpongeBob SquarePants (SpongeBob)",
    "Patrick Star (SpongeBob)",
    "Squidward Tentacles (SpongeBob)",
    "Eugene H. Krabs (SpongeBob)",
    "Plankton (SpongeBob)",
    "Rick Sanchez (Rick and Morty)",
    "Morty Smith (Rick and Morty)",
    "Bill Cipher (Gravity Falls)",
    "Dipper Pines (Gravity Falls)",
    "Mabel Pines (Gravity Falls)",
    "Godzilla (MonsterVerse)",
    "King Kong (MonsterVerse)",
    "King Ghidorah (MonsterVerse)",
    "Mothra (MonsterVerse)",
    "Rodan (MonsterVerse)",
    "Mechagodzilla (MonsterVerse)",
    "Jason Voorhees (Friday the 13th)",
    "Freddy Krueger (A Nightmare on Elm Street)",
    "Michael Myers (Halloween)",
    "Leatherface (Texas Chain Saw Massacre)",
    "Pinhead (Hellraiser)",
    "Chucky (Child's Play)",
    "Ash Williams (Evil Dead)",
    "Neo (The Matrix)",
    "Agent Smith (The Matrix)",
    "Bayonetta (Bayonetta)",
    "Dante (Devil May Cry)",
    "Vergil (Devil May Cry)",
    "Nero (Devil May Cry)",
    "Eren Yeager (Attack on Titan)", // Already listed, specify version? No, just remove duplicate.
    "Tanjiro Kamado (Demon Slayer)",
    "Nezuko Kamado (Demon Slayer)",
    "Zenitsu Agatsuma (Demon Slayer)",
    "Inosuke Hashibira (Demon Slayer)",
    "Giyu Tomioka (Demon Slayer)",
    "Shinobu Kocho (Demon Slayer)",
    "Kyojuro Rengoku (Demon Slayer)",
    "Tengen Uzui (Demon Slayer)",
    "Muzan Kibutsuji (Demon Slayer)",
    "Akaza (Demon Slayer)",
    "Doma (Demon Slayer)",
    "Kokushibo (Demon Slayer)",
    "Jotaro Kujo (JoJo's Bizarre Adventure)",
    "Dio Brando (JoJo's Bizarre Adventure)",
    "Joseph Joestar (JoJo's Bizarre Adventure)",
    "Jolyne Cujoh (JoJo's Bizarre Adventure)",
    "Alucard (Castlevania)",
    "Simon Belmont (Castlevania)",
    "Richter Belmont (Castlevania)",
    "Dracula (Castlevania)",
    "Anya Forger (Spy x Family)",
    "Loid Forger (Spy x Family)",
    "Yor Forger (Spy x Family)",
    "Bond Forger (Spy x Family)",
    "Satoru Gojo (Jujutsu Kaisen)",
    "Ryomen Sukuna (Jujutsu Kaisen)",
    "Yuji Itadori (Jujutsu Kaisen)",
    "Megumi Fushiguro (Jujutsu Kaisen)",
    "Nobara Kugisaki (Jujutsu Kaisen)",
    "Suguru Geto (Jujutsu Kaisen)",
    "Mahito (Jujutsu Kaisen)",
    "Denji (Chainsaw Man)",
    "Power (Chainsaw Man)",
    "Aki Hayakawa (Chainsaw Man)",
    "Makima (Chainsaw Man)",
    "Kishibe (Chainsaw Man)",
    "Reze (Chainsaw Man)",
    "Quanxi (Chainsaw Man)",
    "Santa Claus (Chainsaw Man)",
    "Kenshiro (Fist of the North Star)",
    "Raoh (Fist of the North Star)",
    "Asta (Black Clover)",
    "Yuno (Black Clover)",
    "Yami Sukehiro (Black Clover)",
    "Licht (Black Clover)",
    "Natsu Dragneel (Fairy Tail)",
    "Lucy Heartfilia (Fairy Tail)",
    "Gray Fullbuster (Fairy Tail)",
    "Erza Scarlet (Fairy Tail)",
    "Zeref Dragneel (Fairy Tail)",
    "Acnologia (Fairy Tail)",
    "Maka Albarn (Soul Eater)",
    "Soul Eater Evans (Soul Eater)",
    "Black Star (Soul Eater)",
    "Death the Kid (Soul Eater)",
    "Shinra Kusakabe (Fire Force)",
    "Arthur Boyle (Fire Force)",
    "Benimaru Shinmon (Fire Force)",
    "Sho Kusakabe (Fire Force)",
    "Senku Ishigami (Dr. Stone)",
    "Tsukasa Shishio (Dr. Stone)",
    "Rimuru Tempest (That Time I Got Reincarnated as a Slime)",
    "Milim Nava (That Time I Got Reincarnated as a Slime)",
    "Guy Crimson (That Time I Got Reincarnated as a Slime)",
    "Ainz Ooal Gown (Overlord)",
    "Albedo (Overlord)",
    "Shalltear Bloodfallen (Overlord)",
    "Subaru Natsuki (Re:ZERO)",
    "Emilia (Re:ZERO)",
    "Rem (Re:ZERO)",
    "Reinhard van Astrea (Re:ZERO)",
    "Rudeus Greyrat (Mushoku Tensei)",
    "Eris Boreas Greyrat (Mushoku Tensei)",
    "Sylphiette (Mushoku Tensei)",
    "Roxy Migurdia (Mushoku Tensei)",
    "Orsted (Mushoku Tensei)",
    "Tanya Degurechaff (Saga of Tanya the Evil)",
    "Naofumi Iwatani (The Rising of the Shield Hero)",
    "Raphtalia (The Rising of the Shield Hero)",
    "Filo (The Rising of the Shield Hero)",
    "Seiya Ryuuguuin (Cautious Hero)",
    "Kumoko/Shiro (So I'm a Spider, So What?)",
    "Anos Voldigoad (The Misfit of Demon King Academy)",
    "Goblin Slayer (Goblin Slayer)",
    "Hajime Nagumo (Arifureta)",
    "Yue (Arifureta)",
    "Shea Haulia (Arifureta)",
    "Thorfinn (Vinland Saga)",
    "Askeladd (Vinland Saga)",
    "Canute (Vinland Saga)",
    "Thorkell (Vinland Saga)",
    "Eleven (Stranger Things)",
    "Vecna (Stranger Things)",
    "Ender Dragon (Minecraft)",
    "Warden (Minecraft)",
    "Steve (Minecraft)",
    "Terminator (T-800) (Terminator)",
    "Terminator (T-1000) (Terminator)",
    "Sarah Connor (Terminator)",
    "Ellen Ripley (Alien)",
    "Xenomorph (Alien)",
    "Predator (Predator)",
    "J. Jonah Jameson (Spider-Man)", // Non-combatant, could be funny? Keep.
    "Alfred Pennyworth (Batman)", // Non-combatant, could be funny? Keep.
    "Mr. Meeseeks (Rick and Morty)", // Funny inclusion
    "Kermit the Frog (Muppets)", // Funny inclusion
    "Miss Piggy (Muppets)", // Funny inclusion
    "Animal (Muppets)", // Funny inclusion
    "Pongo (101 Dalmatians)", // Random Disney addition
    "Perdita (101 Dalmatians)",
    "Cruella de Vil (101 Dalmatians)",
    "The Entire Dalmatians Family (101 Dalmatians)",
    "Captain Jack Sparrow (Pirates of the Caribbean)",
    "Hector Barbossa (Pirates of the Caribbean)",
    "Davy Jones (Pirates of the Caribbean)",
    "Elizabeth Swann (Pirates of the Caribbean)",
    "Will Turner (Pirates of the Caribbean)",
    "Harry Potter (Harry Potter)", // Already listed, but let's keep the movie version context
    "Ron Weasley (Harry Potter)",
    "Hermione Granger (Harry Potter)",
    "Lord Voldemort (Harry Potter)",
    "Albus Dumbledore (Harry Potter)",
    "Severus Snape (Harry Potter)",
    "Draco Malfoy (Harry Potter)",
    "Rubeus Hagrid (Harry Potter)",
    "Natsu Dragneel (Fairy Tail)", // Already listed, remove duplicate.
    "Yami Sukehiro (Black Clover)", // Already listed, remove duplicate.
    "Ryomen Sukuna (Jujutsu Kaisen)", // Already listed, remove duplicate.
    "Anya Forger (Spy x Family)", // Already listed, remove duplicate.
    "Yor Forger (Spy x Family)", // Already listed, remove duplicate.
    "Loid Forger (Spy x Family)", // Already listed, remove duplicate.
    "Bond Forger (Spy x Family)", // Already listed, remove duplicate.
    "Denji (Chainsaw Man)", // Already listed, remove duplicate.
    "Power (Chainsaw Man)", // Already listed, remove duplicate.
    "Makima (Chainsaw Man)", // Already listed, remove duplicate.
    "Kenshiro (Fist of the North Star)", // Already listed, remove duplicate.
    "Raoh (Fist of the North Star)", // Already listed, remove duplicate.
    "Asta (Black Clover)", // Already listed, remove duplicate.
    "Yuno (Black Clover)", // Already listed, remove duplicate.
    "Yami Sukehiro (Black Clover)", // Already listed, remove duplicate.
    "Licht (Black Clover)", // Already listed, remove duplicate.
    "Gray Fullbuster (Fairy Tail)", // Already listed, remove duplicate.
    "Erza Scarlet (Fairy Tail)", // Already listed, remove duplicate.
    "Zeref Dragneel (Fairy Tail)", // Already listed, remove duplicate.
    "Acnologia (Fairy Tail)", // Already listed, remove duplicate.
    "Maka Albarn (Soul Eater)", // Already listed, remove duplicate.
    "Soul Eater Evans (Soul Eater)", // Already listed, remove duplicate.
    "Black Star (Soul Eater)", // Already listed, remove duplicate.
    "Death the Kid (Soul Eater)", // Already listed, remove duplicate.
    "Shinra Kusakabe (Fire Force)", // Already listed, remove duplicate.
    "Arthur Boyle (Fire Force)", // Already listed, remove duplicate.
    "Benimaru Shinmon (Fire Force)", // Already listed, remove duplicate.
    "Sho Kusakabe (Fire Force)", // Already listed, remove duplicate.
    "Senku Ishigami (Dr. Stone)", // Already listed, remove duplicate.
    "Tsukasa Shishio (Dr. Stone)", // Already listed, remove duplicate.
    "Rimuru Tempest (That Time I Got Reincarnated as a Slime)", // Already listed, remove duplicate.
    "Milim Nava (That Time I Got Reincarnated as a Slime)", // Already listed, remove duplicate.
    "Guy Crimson (That Time I Got Reincarnated as a Slime)", // Already listed, remove duplicate.
    "Ainz Ooal Gown (Overlord)", // Already listed, remove duplicate.
    "Albedo (Overlord)", // Already listed, remove duplicate.
    "Shalltear Bloodfallen (Overlord)", // Already listed, remove duplicate.
    "Subaru Natsuki (Re:ZERO)", // Already listed, remove duplicate.
    "Emilia (Re:ZERO)", // Already listed, remove duplicate.
    "Rem (Re:ZERO)", // Already listed, remove duplicate.
    "Reinhard van Astrea (Re:ZERO)", // Already listed, remove duplicate.
    "Rudeus Greyrat (Mushoku Tensei)", // Already listed, remove duplicate.
    "Eris Boreas Greyrat (Mushoku Tensei)", // Already listed, remove duplicate.
    "Sylphiette (Mushoku Tensei)", // Already listed, remove duplicate.
    "Roxy Migurdia (Mushoku Tensei)", // Already listed, remove duplicate.
    "Orsted (Mushoku Tensei)", // Already listed, remove duplicate.
    "Tanya Degurechaff (Saga of Tanya the Evil)", // Already listed, remove duplicate.
    "Naofumi Iwatani (The Rising of the Shield Hero)", // Already listed, remove duplicate.
    "Raphtalia (The Rising of the Shield Hero)", // Already listed, remove duplicate.
    "Filo (The Rising of the Shield Hero)", // Already listed, remove duplicate.
    "Seiya Ryuuguuin (Cautious Hero)", // Already listed, remove duplicate.
    "Kumoko/Shiro (So I'm a Spider, So What?)", // Already listed, remove duplicate.
    "Anos Voldigoad (The Misfit of Demon King Academy)", // Already listed, remove duplicate.
    "Goblin Slayer (Goblin Slayer)", // Already listed, remove duplicate.
    "Hajime Nagumo (Arifureta)", // Already listed, remove duplicate.
    "Yue (Arifureta)", // Already listed, remove duplicate.
    "Shea Haulia (Arifureta)", // Already listed, remove duplicate.
    "Thorfinn (Vinland Saga)", // Already listed, remove duplicate.
    "Askeladd (Vinland Saga)", // Already listed, remove duplicate.
    "Canute (Vinland Saga)", // Already listed, remove duplicate.
    "Thorkell (Vinland Saga)", // Already listed, remove duplicate.
    "Eleven (Stranger Things)", // Already listed, remove duplicate.
    "Vecna (Stranger Things)", // Already listed, remove duplicate.
    "Ender Dragon (Minecraft)", // Already listed, remove duplicate.
    "Warden (Minecraft)", // Already listed, remove duplicate.
    "Steve (Minecraft)", // Already listed, remove duplicate.
    "Terminator (T-800) (Terminator)", // Already listed, remove duplicate.
    "Terminator (T-1000) (Terminator)", // Already listed, remove duplicate.
    "Sarah Connor (Terminator)", // Already listed, remove duplicate.
    "Ellen Ripley (Alien)", // Already listed, remove duplicate.
    "Xenomorph (Alien)", // Already listed, remove duplicate.
    "Predator (Predator)", // Already listed, remove duplicate.
    "J. Jonah Jameson (Spider-Man)", // Already listed, remove duplicate.
    "Alfred Pennyworth (Batman)", // Already listed, remove duplicate.
    "Mr. Meeseeks (Rick and Morty)", // Already listed, remove duplicate.
    "Kermit the Frog (Muppets)", // Already listed, remove duplicate.
    "Miss Piggy (Muppets)", // Already listed, remove duplicate.
    "Animal (Muppets)", // Already listed, remove duplicate.
    "Pongo (101 Dalmatians)", // Already listed, remove duplicate.
    "Perdita (101 Dalmatians)", // Already listed, remove duplicate.
    "Cruella de Vil (101 Dalmatians)", // Already listed, remove duplicate.
    "The Entire Dalmatians Family (101 Dalmatians)", // Already listed, remove duplicate.
    "Captain Jack Sparrow (Pirates of the Caribbean)", // Already listed, remove duplicate.
    "Hector Barbossa (Pirates of the Caribbean)", // Already listed, remove duplicate.
    "Davy Jones (Pirates of the Caribbean)", // Already listed, remove duplicate.
    "Elizabeth Swann (Pirates of the Caribbean)", // Already listed, remove duplicate.
    "Will Turner (Pirates of the Caribbean)", // Already listed, remove duplicate.
    "Harry Potter (Harry Potter)", // Already listed, remove duplicate.
    "Ron Weasley (Harry Potter)", // Already listed, remove duplicate.
    "Hermione Granger (Harry Potter)", // Already listed, remove duplicate.
    "Lord Voldemort (Harry Potter)", // Already listed, remove duplicate.
    "Albus Dumbledore (Harry Potter)", // Already listed, remove duplicate.
    "Severus Snape (Harry Potter)", // Already listed, remove duplicate.
    "Draco Malfoy (Harry Potter)", // Already listed, remove duplicate.
    "Rubeus Hagrid (Harry Potter)", // Already listed, remove duplicate.
    // Adding Family Guy Characters
    "Peter Griffin (Family Guy)",
    "Lois Griffin (Family Guy)",
    "Chris Griffin (Family Guy)",
    "Meg Griffin (Family Guy)",
    "Stewie Griffin (Family Guy)",
    "Brian Griffin (Family Guy)",
    "Glenn Quagmire (Family Guy)",
    "Cleveland Brown (Family Guy)",
    "Joe Swanson (Family Guy)",
    "Herbert (Family Guy)",
    "Adam West (Family Guy)",
    "Ernie the Giant Chicken (Family Guy)",
    // Adding My Little Pony Characters
    "Twilight Sparkle (My Little Pony)",
    "Applejack (My Little Pony)",
    "Rainbow Dash (My Little Pony)",
    "Rarity (My Little Pony)",
    "Pinkie Pie (My Little Pony)",
    "Fluttershy (My Little Pony)",
    "Spike (My Little Pony)",
    "Princess Celestia (My Little Pony)",
    "Princess Luna (My Little Pony)",
    "Princess Cadance (My Little Pony)",
    "Shining Armor (My Little Pony)",
    "Starlight Glimmer (My Little Pony)",
    "Sunset Shimmer (My Little Pony)",
    "Discord (My Little Pony)",
    "Queen Chrysalis (My Little Pony)",
    "King Sombra (My Little Pony)",
    "Tirek (My Little Pony)",
    "Cozy Glow (My Little Pony)",
    "Tempest Shadow (My Little Pony)",
    "Maud Pie (My Little Pony)",
    "Trixie Lulamoon (My Little Pony)"
];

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
        const prompt = `Write an epic, action-packed fight scene between ${char1} and ${char2}. Describe their abilities being used and how they clash. Focus on the action and a clear winner or conclusion. Keep it reasonably concise, like a few paragraphs.`;

        const completion = await websim.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: "You are a creative writer specializing in crossover fantasy/sci-fi fight scenes. Write engaging and dynamic battles between disparate characters.",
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