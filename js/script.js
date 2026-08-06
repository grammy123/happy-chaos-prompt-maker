// =====================================
// Happy Chaos Prompt Maker
// Complete script.js
// =====================================

// ---------- Page Elements ----------

const character = document.getElementById("character");
const emotion = document.getElementById("emotion");
const activity = document.getElementById("activity");
const scene = document.getElementById("scene");
const style = document.getElementById("style");
const typography = document.getElementById("typography");
const decorations = document.getElementById("decorations");
const caption = document.getElementById("caption");
const chaos = document.getElementById("chaos");

const generateBtn = document.getElementById("generate-btn");
const randomBtn = document.getElementById("random-btn");
const clearBtn = document.getElementById("clear-btn");
const copyBtn = document.getElementById("copy-btn");

const output = document.getElementById("prompt-output");
const presetSelect = document.getElementById("preset-select");
const applyPresetBtn = document.getElementById("apply-preset-btn");
const scrollTopBtn = document.getElementById("scroll-top-btn");
const scrollBottomBtn = document.getElementById("scroll-bottom-btn");
// ---------- Premium Output Elements ----------

const premiumTabs = document.querySelectorAll("[data-premium-tab]");
const premiumPanels = document.querySelectorAll("[data-premium-panel]");
const premiumCopyButtons = document.querySelectorAll("[data-copy-target]");

const sunoOutput = document.getElementById("suno-output");
const videoOutput = document.getElementById("video-output");
const marketingOutput = document.getElementById("marketing-output");
const gptOutput = document.getElementById("gpt-output");

const premiumToast = document.getElementById("premium-toast");

const emptyMessage = "Your prompt will appear here...";
const premiumEmptyMessages = {
    suno: "Generate your main prompt to create a Suno AI music prompt.",
    video: "Generate your main prompt to create a video script prompt.",
    marketing: "Generate your main prompt to create a marketing prompt.",
    gpt: "Generate your main prompt to create a complete Custom GPT configuration."
};

// ---------- Expanded Option Data ----------

const data = {
    character: [
        "None",
        "Bear",
        "Bunny",
        "Capybara",
        "Cat",
        "Chicken",
        "Cow",
        "Deer",
        "Dog",
        "Duck",
        "Fox",
        "Frog",
        "Goat",
        "Hamster",
        "Hedgehog",
        "Koala",
        "Llama",
        "Monkey",
        "Mouse",
        "Otter",
        "Owl",
        "Panda",
        "Penguin",
        "Pig",
        "Raccoon",
        "Red Panda",
        "Sloth",
        "Squirrel",
        "Tiger Cub",
        "Turtle",
        "Wolf"
    ],

    emotion: [
        "None",
        "Awkward",
        "Confused",
        "Cozy",
        "Curious",
        "Determined",
        "Dreamy",
        "Embarrassed",
        "Excited",
        "Frustrated",
        "Goofy",
        "Grumpy",
        "Happy",
        "Jealous",
        "Joyful",
        "Mischievous",
        "Nervous",
        "Overwhelmed",
        "Proud",
        "Relaxed",
        "Scared",
        "Shocked",
        "Silly",
        "Sleepy",
        "Surprised",
        "Tired"
    ],

    activity: [
        "None",
        "Baking Cookies",
        "Camping",
        "Cleaning",
        "Cooking",
        "Crocheting",
        "Dancing",
        "Doing Laundry",
        "Doing Yoga",
        "Drinking Coffee",
        "Drawing",
        "Eating Ice Cream",
        "Eating Pizza",
        "Fishing",
        "Gaming",
        "Gardening",
        "Having a Picnic",
        "Journaling",
        "Knitting",
        "Listening to Music",
        "Meditating",
        "Painting",
        "Playing Guitar",
        "Playing Video Games",
        "Playing with Balloons",
        "Reading",
        "Relaxing",
        "Roller Skating",
        "Shopping",
        "Studying",
        "Taking a Nap",
        "Taking Selfies",
        "Walking",
        "Watching Movies",
        "Watching TV",
        "Working on a Laptop",
        "Writing"
    ],

    scene: [
        "None",
        "Art Studio",
        "Autumn Forest",
        "Bakery",
        "Beach",
        "Bedroom",
        "Bookstore",
        "Campsite",
        "Candy Store",
        "Classroom",
        "Coffee Shop",
        "Cozy Cabin",
        "Craft Room",
        "Farm",
        "Flower Field",
        "Forest",
        "Garden",
        "Kitchen",
        "Library",
        "Living Room",
        "Mountain",
        "Office",
        "Park",
        "Picnic Area",
        "Rainy Street",
        "Rooftop",
        "School",
        "Snowy Village",
        "Sunflower Field",
        "Toy Store",
        "Treehouse"
    ],

    style: [
        "None",
        "Animated Movie Inspired",
        "Anime",
        "Cartoon",
        "Children's Book",
        "Chibi",
        "Clay",
        "Colored Pencil",
        "Cute 3D",
        "Digital Painting",
        "Fantasy Illustration",
        "Flat Illustration",
        "Gouache",
        "Hand Drawn",
        "Kawaii",
        "Marker Illustration",
        "Minimalist",
        "Oil Painting",
        "Paper Craft",
        "Plush",
        "Soft Acrylic",
        "Soft Pastel",
        "Sticker Style",
        "Storybook",
        "Watercolor",
        "Whimsical"
    ],

    typography: [
        "None",
        "Balloon Letters",
        "Bold Outline",
        "Bubble Letters",
        "Candy Letters",
        "Cartoon Outline",
        "Children's Book",
        "Chunky Block",
        "Color Splash",
        "Comic Book",
        "Cute Chalk",
        "Doodle Text",
        "Fun Graffiti",
        "Hand Lettering",
        "Marker Style",
        "Neon Glow",
        "Playful Script",
        "Playful Serif",
        "Puffy Letters",
        "Rainbow Letters",
        "Retro Pop",
        "Rounded Letters",
        "Rounded Sans",
        "Soft Puffy",
        "Sticker Letters",
        "Whimsical Script"
    ],

    decorations: [
        "None",
        "Balloons",
        "Burst Shapes",
        "Butterflies",
        "Candy",
        "Clouds",
        "Coffee Beans",
        "Confetti",
        "Cookies",
        "Cute Stickers",
        "Doodles",
        "Fireworks",
        "Flowers",
        "Glitter",
        "Hearts",
        "Leaves",
        "Lightning Bolts",
        "Magic Dust",
        "Moon",
        "Music Notes",
        "Paw Prints",
        "Planets",
        "Rainbows",
        "Smiley Faces",
        "Snowflakes",
        "Sparkles",
        "Speech Bubbles",
        "Stars",
        "Sunshine",
        "Swirls",
        "Tiny Hearts"
    ],

    caption: [
        "None",
        "Adorable",
        "Awkward",
        "Chaotic",
        "Cheesy",
        "Cozy",
        "Cute",
        "Dramatic",
        "Everyday Humor",
        "Feel-Good",
        "Funny",
        "Goofy",
        "Honest",
        "Inspirational",
        "Lighthearted",
        "Meme Style",
        "Motivational",
        "Over-the-Top",
        "Playful",
        "Positive",
        "Relatable",
        "Sarcastic",
        "Sassy",
        "Sweet",
        "Wholesome",
        "Witty"
    ],

    chaos: [
        "None",
        "Absolute Gremlin Energy",
        "Adorably Ridiculous",
        "Maximum Chaos",
        "Organized Chaos",
        "Perfectly Calm",
        "Playfully Chaotic",
        "Pure Chaos",
        "Slightly Silly",
        "Unhinged Fun",
        "Wholesome Mayhem"
    ]
};

// ---------- Presets ----------

const presets = {
    "morning-chaos": {
        character: "Cat",
        emotion: "Sleepy",
        activity: "Drinking Coffee",
        scene: "Kitchen",
        style: "Cute 3D",
        typography: "Bubble Letters",
        decorations: "Coffee Beans",
        caption: "Funny",
        chaos: "Playfully Chaotic"
    },

    "work-struggles": {
        character: "Panda",
        emotion: "Grumpy",
        activity: "Working on a Laptop",
        scene: "Office",
        style: "Cartoon",
        typography: "Chunky Block",
        decorations: "Lightning Bolts",
        caption: "Relatable",
        chaos: "Organized Chaos"
    },

    "cozy-weekend": {
        character: "Fox",
        emotion: "Cozy",
        activity: "Reading",
        scene: "Cozy Cabin",
        style: "Storybook",
        typography: "Children's Book",
        decorations: "Tiny Hearts",
        caption: "Wholesome",
        chaos: "Perfectly Calm"
    },

    "snack-attack": {
        character: "Hamster",
        emotion: "Excited",
        activity: "Eating Pizza",
        scene: "Kitchen",
        style: "Cute 3D",
        typography: "Bubble Letters",
        decorations: "Cookies",
        caption: "Funny",
        chaos: "Playfully Chaotic"
    },

    "creative-mode": {
        character: "Bunny",
        emotion: "Determined",
        activity: "Painting",
        scene: "Art Studio",
        style: "Watercolor",
        typography: "Hand Lettering",
        decorations: "Color Splash",
        caption: "Inspirational",
        chaos: "Organized Chaos"
    },

    "gamer-life": {
        character: "Cat",
        emotion: "Determined",
        activity: "Playing Video Games",
        scene: "Bedroom",
        style: "Cartoon",
        typography: "Chunky Block",
        decorations: "Lightning Bolts",
        caption: "Relatable",
        chaos: "Playfully Chaotic"
    },

    "rainy-day": {
        character: "Otter",
        emotion: "Dreamy",
        activity: "Reading",
        scene: "Rainy Street",
        style: "Soft Pastel",
        typography: "Whimsical Script",
        decorations: "Clouds",
        caption: "Cozy",
        chaos: "Perfectly Calm"
    },

    "vacation-mood": {
        character: "Capybara",
        emotion: "Relaxed",
        activity: "Having a Picnic",
        scene: "Beach",
        style: "Kawaii",
        typography: "Rainbow Letters",
        decorations: "Sunshine",
        caption: "Feel-Good",
        chaos: "Slightly Silly"
    },

    "spring-happiness": {
        character: "Duck",
        emotion: "Joyful",
        activity: "Gardening",
        scene: "Flower Field",
        style: "Gouache",
        typography: "Playful Script",
        decorations: "Butterflies",
        caption: "Positive",
        chaos: "Wholesome Mayhem"
    },

    "spooky-season": {
        character: "Owl",
        emotion: "Mischievous",
        activity: "Walking",
        scene: "Autumn Forest",
        style: "Fantasy Illustration",
        typography: "Bold Outline",
        decorations: "Moon",
        caption: "Playful",
        chaos: "Unhinged Fun"
    },

    "holiday-cheer": {
        character: "Bear",
        emotion: "Joyful",
        activity: "Baking Cookies",
        scene: "Snowy Village",
        style: "Children's Book",
        typography: "Candy Letters",
        decorations: "Snowflakes",
        caption: "Wholesome",
        chaos: "Wholesome Mayhem"
    },

    "winter-snuggles": {
        character: "Penguin",
        emotion: "Cozy",
        activity: "Drinking Coffee",
        scene: "Cozy Cabin",
        style: "Plush",
        typography: "Soft Puffy",
        decorations: "Snowflakes",
        caption: "Sweet",
        chaos: "Perfectly Calm"
    },

    "party-animal": {
        character: "Dog",
        emotion: "Excited",
        activity: "Dancing",
        scene: "Rooftop",
        style: "Sticker Style",
        typography: "Balloon Letters",
        decorations: "Confetti",
        caption: "Goofy",
        chaos: "Pure Chaos"
    },

    "nap-time": {
        character: "Sloth",
        emotion: "Sleepy",
        activity: "Taking a Nap",
        scene: "Bedroom",
        style: "Soft Pastel",
        typography: "Rounded Letters",
        decorations: "Clouds",
        caption: "Relatable",
        chaos: "Perfectly Calm"
    },

    "maximum-chaos": {
        character: "Raccoon",
        emotion: "Overwhelmed",
        activity: "Playing with Balloons",
        scene: "Candy Store",
        style: "Cute 3D",
        typography: "Fun Graffiti",
        decorations: "Burst Shapes",
        caption: "Chaotic",
        chaos: "Absolute Gremlin Energy"
    }
};

// ---------- Dropdown Helpers ----------

function fillDropdown(dropdown, options) {
    if (!dropdown) {
        return;
    }

    dropdown.innerHTML = "";

    options.forEach((optionText) => {
        const option = document.createElement("option");

        option.value = optionText;
        option.textContent = optionText;

        dropdown.appendChild(option);
    });
}

function loadAllOptions() {
    fillDropdown(character, data.character);
    fillDropdown(emotion, data.emotion);
    fillDropdown(activity, data.activity);
    fillDropdown(scene, data.scene);
    fillDropdown(style, data.style);
    fillDropdown(typography, data.typography);
    fillDropdown(decorations, data.decorations);
    fillDropdown(caption, data.caption);
    fillDropdown(chaos, data.chaos);
}

// ---------- Randomizer ----------

function getRandomItem(options) {
    const usableOptions = options.filter((option) => option !== "None");
    const randomIndex = Math.floor(Math.random() * usableOptions.length);

    return usableOptions[randomIndex];
}

function setRandomValue(control, options) {
    if (control) {
        control.value = getRandomItem(options);
    }
}

function randomizeSelections() {
    setRandomValue(character, data.character);
    setRandomValue(emotion, data.emotion);
    setRandomValue(activity, data.activity);
    setRandomValue(scene, data.scene);
    setRandomValue(style, data.style);
    setRandomValue(typography, data.typography);
    setRandomValue(decorations, data.decorations);
    setRandomValue(caption, data.caption);
    setRandomValue(chaos, data.chaos);
}

// ---------- Value Helper ----------

function getValue(control, fallback) {
    if (!control || !control.value) {
        return fallback;
    }

    return control.value;
}

// ---------- Generate Prompt ----------

function generatePrompt() {
    const selectedCharacter = getValue(character, "None");
    const selectedEmotion = getValue(emotion, "None");
    const selectedActivity = getValue(activity, "None");
    const selectedScene = getValue(scene, "None");
    const selectedStyle = getValue(style, "None");
    const selectedTypography = getValue(typography, "None");
    const selectedDecorations = getValue(decorations, "None");
    const selectedCaption = getValue(caption, "None");
    const selectedChaos = getValue(chaos, "None");

    const subjectParts = [];

    if (selectedEmotion !== "None") {
        subjectParts.push(selectedEmotion.toLowerCase());
    }

    if (selectedCharacter !== "None") {
        subjectParts.push(selectedCharacter.toLowerCase());
    }

    if (selectedActivity !== "None") {
        subjectParts.push(selectedActivity.toLowerCase());
    }

    let prompt = "Create an original image";

    if (subjectParts.length > 0) {
        prompt += ` of a ${subjectParts.join(" ")}`;
    }

    if (selectedScene !== "None") {
        prompt += ` in a ${selectedScene.toLowerCase()}`;
    }

    prompt += ".";

    if (selectedStyle !== "None") {
        prompt += `\n\nRender the scene as a ${selectedStyle.toLowerCase()} illustration with an expressive character, polished details, bright coordinated colors, and a cute social-media-ready composition.`;
    } else {
        prompt += "\n\nUse an expressive character, polished details, bright coordinated colors, and a cute social-media-ready composition.";
    }

    const visualExtras = [];

    if (selectedTypography !== "None") {
        visualExtras.push(
            `${selectedTypography.toLowerCase()} typography`
        );
    }

    if (selectedDecorations !== "None") {
        visualExtras.push(
            `${selectedDecorations.toLowerCase()} as decorative accents`
        );
    }

    if (visualExtras.length > 0) {
        prompt += `\n\nAdd ${visualExtras.join(" and ")}.`;
    }

    if (selectedCaption !== "None") {
        prompt += `\n\nInclude a short ${selectedCaption.toLowerCase()} caption.`;
    }

    if (selectedChaos !== "None") {
        prompt += ` Give the overall image a ${selectedChaos.toLowerCase()} personality.`;
    }

output.textContent = prompt;

generatePremiumOutputs();
}

// ---------- Clear All ----------

function resetDropdown(dropdown) {
    if (dropdown) {
        dropdown.selectedIndex = 0;
    }
}

function clearSelections() {
    resetDropdown(character);
    resetDropdown(emotion);
    resetDropdown(activity);
    resetDropdown(scene);
    resetDropdown(style);
    resetDropdown(typography);
    resetDropdown(decorations);
    resetDropdown(caption);
    resetDropdown(chaos);

    if (presetSelect) {
        presetSelect.selectedIndex = 0;
    }

    output.textContent = emptyMessage;

resetPremiumOutputs();
}

// ---------- Copy Prompt ----------

async function copyPrompt() {
    const promptText = output.textContent.trim();

    if (!promptText || promptText === emptyMessage) {
        alert("Generate a prompt first.");
        return;
    }

    try {
        await navigator.clipboard.writeText(promptText);
        alert("Prompt copied!");
    } catch (error) {
        const temporaryTextArea = document.createElement("textarea");

        temporaryTextArea.value = promptText;
        temporaryTextArea.setAttribute("readonly", "");
        temporaryTextArea.style.position = "fixed";
        temporaryTextArea.style.opacity = "0";

        document.body.appendChild(temporaryTextArea);
        temporaryTextArea.select();
        document.execCommand("copy");
        temporaryTextArea.remove();

        alert("Prompt copied!");
    }
}

// ---------- Apply Presets ----------

function setControlValue(control, value) {
    if (control && value) {
        control.value = value;
    }
}

function applyPreset(presetName) {
    const preset = presets[presetName];

    if (!preset) {
        return;
    }

    setControlValue(character, preset.character);
    setControlValue(emotion, preset.emotion);
    setControlValue(activity, preset.activity);
    setControlValue(scene, preset.scene);
    setControlValue(style, preset.style);
    setControlValue(typography, preset.typography);
    setControlValue(decorations, preset.decorations);
    setControlValue(caption, preset.caption);
    setControlValue(chaos, preset.chaos);

    generatePrompt();
}

if (applyPresetBtn) {
    applyPresetBtn.addEventListener("click", () => {
        const selectedPreset = presetSelect.value;

        if (!selectedPreset) {
            alert("Choose a preset first.");
            return;
        }

        applyPreset(selectedPreset);
    });
}

// ---------- Button Events ----------

if (generateBtn) {
    generateBtn.addEventListener("click", generatePrompt);
}

if (randomBtn) {
    randomBtn.addEventListener("click", () => {
        randomizeSelections();
        generatePrompt();
    });
}

if (clearBtn) {
    clearBtn.addEventListener("click", clearSelections);
}

if (copyBtn) {
    copyBtn.addEventListener("click", copyPrompt);
}

// =====================================
// Premium Output Modules
// =====================================

// ---------- Selection Helpers ----------

function getCurrentSelections() {
    return {
        character: getValue(character, "None"),
        emotion: getValue(emotion, "None"),
        activity: getValue(activity, "None"),
        scene: getValue(scene, "None"),
        style: getValue(style, "None"),
        typography: getValue(typography, "None"),
        decorations: getValue(decorations, "None"),
        caption: getValue(caption, "None"),
        chaos: getValue(chaos, "None")
    };
}

function isChosen(value) {
    return Boolean(value && value !== "None");
}

function hasCreativeSelections(selections) {
    return Object.values(selections).some(isChosen);
}

function readableValue(value, fallback) {
    return isChosen(value) ? value : fallback;
}

function lowercaseValue(value, fallback) {
    return readableValue(value, fallback).toLowerCase();
}

function buildCreativeSubject(selections) {
    const subjectParts = [];

    if (isChosen(selections.emotion)) {
        subjectParts.push(selections.emotion.toLowerCase());
    }

    if (isChosen(selections.character)) {
        subjectParts.push(selections.character.toLowerCase());
    } else {
        subjectParts.push("cute animated character");
    }

    if (isChosen(selections.activity)) {
        subjectParts.push(selections.activity.toLowerCase());
    }

    return subjectParts.join(" ");
}


// ---------- Toast Message ----------

let premiumToastTimer;

function showPremiumToast(message, type = "success") {
    if (!premiumToast) {
        return;
    }

    window.clearTimeout(premiumToastTimer);

    premiumToast.textContent = message;
    premiumToast.dataset.toastType = type;
    premiumToast.hidden = false;

    premiumToastTimer = window.setTimeout(() => {
        premiumToast.hidden = true;
    }, 2600);
}


// ---------- Reset Premium Outputs ----------

function resetPremiumOutputs() {
    if (sunoOutput) {
        sunoOutput.textContent = premiumEmptyMessages.suno;
    }

    if (videoOutput) {
        videoOutput.textContent = premiumEmptyMessages.video;
    }

    if (marketingOutput) {
        marketingOutput.textContent = premiumEmptyMessages.marketing;
    }

    if (gptOutput) {
        gptOutput.textContent = premiumEmptyMessages.gpt;
    }
}


// ---------- Suno AI Music Prompt ----------

function generateSunoPrompt(selections) {
    const subject = buildCreativeSubject(selections);

    const emotionValue = readableValue(
        selections.emotion,
        "playful and uplifting"
    );

    const activityValue = readableValue(
        selections.activity,
        "enjoying a delightfully funny everyday adventure"
    );

    const sceneValue = readableValue(
        selections.scene,
        "a colorful whimsical setting"
    );

    const artStyleValue = readableValue(
        selections.style,
        "cute animated"
    );

    const captionValue = readableValue(
        selections.caption,
        "funny and relatable"
    );

    const chaosValue = readableValue(
        selections.chaos,
        "playfully chaotic"
    );

    const decorationValue = readableValue(
        selections.decorations,
        "sparkles and playful accents"
    );

    return `SUNO AI MUSIC PROMPT

SONG TITLE:
"Happy Chaos: ${readableValue(selections.character, "Little Hero")} Edition"

CORE CONCEPT:
Create an original, catchy song about a ${subject} in ${sceneValue.toLowerCase()}. The character is ${activityValue.toLowerCase()}, turning an ordinary moment into a cute, humorous, and memorable adventure.

GENRE AND STYLE:
Upbeat pop with playful indie-pop, light electronic, and whimsical animated-soundtrack influences. The production should feel polished, modern, energetic, and social-media friendly.

MOOD:
${emotionValue}, ${captionValue.toLowerCase()}, charming, expressive, and ${chaosValue.toLowerCase()}.

TEMPO:
Approximately 112–126 BPM with a bouncy, easy-to-follow rhythm.

VOCALS:
Warm, expressive lead vocal with clear pronunciation, playful personality, and an instantly memorable chorus. Add light background harmonies, cheerful call-and-response moments, and small vocal reactions where appropriate.

INSTRUMENTATION:
• Bright acoustic or clean electric guitar
• Bouncy bass
• Crisp pop drums
• Hand claps and finger snaps
• Playful synths
• Light bells, chimes, or glockenspiel
• Small sound-design accents inspired by ${decorationValue.toLowerCase()}

SONG STRUCTURE:
• Short musical intro
• Verse 1 introducing the character and situation
• Pre-chorus building anticipation
• Big memorable chorus
• Verse 2 escalating the funny situation
• Pre-chorus
• Chorus
• Short playful bridge
• Final double chorus
• Cute musical ending

LYRICAL DIRECTION:
Write complete original lyrics that tell a clear mini-story. Use simple, conversational language, vivid visual details, internal rhymes, and a repeatable hook. The chorus should be short enough to work in social-media clips.

CHORUS IDEA:
Center the hook around embracing the mess, laughing through the moment, and turning everyday chaos into something joyful.

VISUAL PERSONALITY:
The song should feel like the musical companion to a ${artStyleValue.toLowerCase()} illustration featuring ${subject}. Imagine bright coordinated colors, expressive reactions, fun typography, and a polished animated composition.

AVOID:
• Dark or aggressive themes
• Overly complicated lyrics
• Long instrumental solos
• References to copyrighted characters, songs, or artists
• Generic filler lyrics
• A slow or gloomy ending

FINAL GOAL:
Produce a complete, radio-ready, highly memorable song with a strong hook, clear story, playful emotional arc, and enough personality to support a cute animated music video.`;
}


// ---------- Video Script Prompt ----------

function generateVideoScriptPrompt(selections) {
    const subject = buildCreativeSubject(selections);

    const sceneValue = readableValue(
        selections.scene,
        "a colorful whimsical setting"
    );

    const styleValue = readableValue(
        selections.style,
        "cute animated"
    );

    const typographyValue = readableValue(
        selections.typography,
        "playful bubble-letter"
    );

    const decorationValue = readableValue(
        selections.decorations,
        "sparkles and expressive doodles"
    );

    const captionValue = readableValue(
        selections.caption,
        "funny and relatable"
    );

    const chaosValue = readableValue(
        selections.chaos,
        "playfully chaotic"
    );

    return `COMPLETE SHORT-FORM VIDEO SCRIPT PROMPT

PROJECT:
Create a polished 30–45 second vertical social-media video featuring ${subject} in ${sceneValue.toLowerCase()}.

FORMAT:
• Vertical 9:16
• Fast, clear pacing
• Suitable for TikTok, Instagram Reels, YouTube Shorts, and Pinterest
• Original visuals and wording
• No copyrighted characters or logos

VISUAL STYLE:
Use a ${styleValue.toLowerCase()} visual treatment with expressive character animation, bright coordinated colors, clean composition, and ${decorationValue.toLowerCase()}.

TONE:
${captionValue}, charming, visually funny, and ${chaosValue.toLowerCase()}.

SCENE 1 — HOOK
Duration: 0–4 seconds

Visual:
Open with an immediate close-up of the character reacting dramatically to the situation. Show the main activity clearly within the first second.

On-screen text:
"POV: You thought today would be normal..."

Voiceover:
"I had one tiny plan. Just one."

Direction:
Use a quick zoom, expressive face, and a small burst animation to grab attention.

SCENE 2 — SETUP
Duration: 4–10 seconds

Visual:
Reveal the full environment and show the character beginning ${lowercaseValue(
        selections.activity,
        "a simple everyday task"
    )}.

Voiceover:
"It was supposed to be easy, peaceful, and completely under control."

On-screen text:
"Everything is fine."

Direction:
Use ${typographyValue.toLowerCase()} typography and calm music that hints something is about to go wrong.

SCENE 3 — ESCALATION
Duration: 10–20 seconds

Visual:
Introduce two or three escalating visual problems. Each problem should connect naturally to the selected activity and environment.

Voiceover:
"Then one thing happened. Then another thing happened. Then the universe chose chaos."

On-screen text:
"Well... that escalated."

Direction:
Increase the editing speed. Add reaction cuts, sound effects, ${decorationValue.toLowerCase()}, and playful camera movement.

SCENE 4 — PEAK CHAOS
Duration: 20–30 seconds

Visual:
Show the funniest and most visually exaggerated moment. Keep the character cute and expressive rather than distressed.

Voiceover:
"At this point, I was no longer solving the problem. I had become part of the problem."

On-screen text:
"${chaosValue}"

Direction:
Use a dramatic pause followed by a quick visual payoff.

SCENE 5 — RESOLUTION
Duration: 30–40 seconds

Visual:
The character relaxes, proudly accepts the mess, or finds an unexpectedly adorable solution.

Voiceover:
"And honestly? I think I handled that beautifully."

On-screen text:
"Survived. Thrived. Barely."

Direction:
Return to warmer pacing and end on a strong reaction pose.

FINAL CALL TO ACTION
Duration: Final 3–5 seconds

On-screen text:
"Tag someone whose life looks like this."

Voiceover:
"Tell me I'm not the only one."

AUDIO DIRECTION:
Use upbeat, playful music with light percussion, cartoon-style accent sounds, and a satisfying musical hit at the final joke.

CAPTION:
Write a short ${captionValue.toLowerCase()} social caption that summarizes the moment and invites comments.

FINAL QUALITY REQUIREMENTS:
• Strong hook in the first two seconds
• One clear story
• Readable on-screen text
• No overcrowded frames
• Smooth transitions
• Consistent character appearance
• Clear comedic payoff
• Complete beginning, middle, and ending
• Immediately usable as a production script`;
}


// ---------- Marketing Prompt ----------

function generateMarketingPrompt(selections) {
    const subject = buildCreativeSubject(selections);

    const styleValue = readableValue(
        selections.style,
        "cute animated"
    );

    const typographyValue = readableValue(
        selections.typography,
        "playful rounded"
    );

    const decorationValue = readableValue(
        selections.decorations,
        "sparkles and whimsical accents"
    );

    const captionValue = readableValue(
        selections.caption,
        "funny and relatable"
    );

    const sceneValue = readableValue(
        selections.scene,
        "a colorful everyday setting"
    );

    return `COMPLETE MARKETING CAMPAIGN PROMPT

CAMPAIGN CONCEPT:
Create a polished promotional campaign built around ${subject} in ${sceneValue.toLowerCase()}. The campaign should turn the character's situation into a shareable, emotionally engaging creative concept.

CAMPAIGN GOAL:
Use the visual concept to attract attention, increase engagement, encourage sharing, and promote a cute digital product, printable, creative resource, social post, or AI-generated artwork collection.

TARGET AUDIENCE:
• People who enjoy cute and funny content
• Digital-product shoppers
• AI-art creators
• Social-media users who share relatable humor
• Fans of expressive animal characters
• Small-business owners looking for engaging visual content

CORE MESSAGE:
Everyday life may be chaotic, but creativity can make it funny, adorable, and worth sharing.

BRAND POSITIONING:
Friendly, imaginative, beginner-accessible, polished, playful, and visually memorable.

VISUAL DIRECTION:
Use a ${styleValue.toLowerCase()} illustration style with ${typographyValue.toLowerCase()} typography, ${decorationValue.toLowerCase()}, expressive character poses, bright coordinated colors, and a clean social-media-ready layout.

PRIMARY HEADLINE:
"Turn Everyday Chaos Into Something Adorable"

SECONDARY HEADLINE:
"Cute ideas. Funny moments. Endless creative possibilities."

SHORT SALES HOOK:
Create scroll-stopping visuals inspired by the funny little moments everyone understands.

SOCIAL-MEDIA CAPTION:
Meet the ${subject} who had one simple plan—and somehow created a whole adventure. If your day has ever gone from calm to completely chaotic in five minutes, this one is for you. ✨

Use this concept to create cute posts, digital products, memes, stickers, printables, marketing graphics, or AI artwork that feels original, expressive, and ready to share.

CALL TO ACTION:
"Create your own Happy Chaos prompt today."

ALTERNATIVE CALLS TO ACTION:
• "Mix your favorites and generate something adorable."
• "Try the randomizer and see what chaos appears."
• "Save this idea for your next creative project."
• "Share your funniest combination."

PRODUCT DESCRIPTION:
A playful creative concept featuring ${subject}, designed in a ${styleValue.toLowerCase()} style with a ${captionValue.toLowerCase()} personality. Perfect for social graphics, digital downloads, printable art, stickers, content ideas, and creative AI-image projects.

EMAIL SUBJECT LINES:
1. Your next cute content idea is here ✨
2. Turn a chaotic day into creative inspiration
3. Meet your new favorite funny character
4. Need an adorable post idea?
5. A little chaos makes everything more fun

SHORT EMAIL COPY:
Sometimes the best creative ideas come from life's funniest little disasters. This cheerful concept combines an expressive character, a relatable moment, and a polished visual style to help you create content people instantly understand and want to share.

SOCIAL POST VARIATIONS:

Instagram:
Use a strong visual first, a short relatable story, and a question asking followers what they would choose.

Facebook:
Use a conversational caption that invites people to tag a friend who matches the character's personality.

Pinterest:
Use a keyword-rich title focused on cute AI art ideas, funny animal illustrations, creative prompts, digital products, and social-media inspiration.

TikTok or Reels:
Turn the concept into a quick before-and-after transformation from "simple plan" to "happy chaos."

HASHTAGS:
#HappyChaos #CuteAIArt #AIPromptIdeas #FunnyAnimals #DigitalCreator #CreativeBusiness #KawaiiArt #ContentIdeas #SocialMediaDesign #DigitalProducts

PROMOTIONAL ASSET CHECKLIST:
• One square social graphic
• One vertical story or Reel cover
• One Pinterest pin
• One product thumbnail
• One email banner
• One short video
• One quote graphic
• One alternate color version

FINAL REQUIREMENTS:
• Keep all wording clear and beginner-friendly
• Avoid exaggerated income claims
• Avoid copyrighted brands and characters
• Use original promotional language
• Keep visual hierarchy clean
• Make the campaign immediately reusable
• Maintain a consistent ${captionValue.toLowerCase()} tone`;
}

// ---------- Complete Custom GPT Builder ----------

function generateCustomGPTConfiguration(selections) {
    const characterValue = readableValue(
        selections.character,
        "cute expressive characters"
    );

    const emotionValue = readableValue(
        selections.emotion,
        "playful and emotionally expressive"
    );

    const activityValue = readableValue(
        selections.activity,
        "creative everyday activities"
    );

    const sceneValue = readableValue(
        selections.scene,
        "colorful whimsical environments"
    );

    const styleValue = readableValue(
        selections.style,
        "cute polished illustration"
    );

    const typographyValue = readableValue(
        selections.typography,
        "playful rounded typography"
    );

    const decorationValue = readableValue(
        selections.decorations,
        "sparkles, doodles, and cute accents"
    );

    const captionValue = readableValue(
        selections.caption,
        "funny, relatable, and shareable"
    );

    const chaosValue = readableValue(
        selections.chaos,
        "playfully chaotic"
    );

    const gptName =
        `${characterValue} Happy Chaos Prompt Assistant`;

    return `COMPLETE CUSTOM GPT CONFIGURATION

==================================================
1. CUSTOM GPT NAME
==================================================

${gptName}


==================================================
2. CUSTOM GPT DESCRIPTION
==================================================

A beginner-friendly creative assistant that helps users generate polished AI image prompts, visual concepts, captions, content ideas, and themed creative directions featuring ${characterValue.toLowerCase()}, ${activityValue.toLowerCase()}, and ${sceneValue.toLowerCase()}.

The GPT specializes in ${styleValue.toLowerCase()} visuals, ${typographyValue.toLowerCase()}, ${decorationValue.toLowerCase()}, and ${captionValue.toLowerCase()} creative content with a ${chaosValue.toLowerCase()} personality.


==================================================
3. SUGGESTED WELCOME MESSAGE
==================================================

Hi! ✨ Welcome to the ${gptName}.

I can help you create cute, funny, expressive, and polished AI image prompts using characters, emotions, activities, scenes, visual styles, typography, decorations, captions, and chaos levels.

Tell me your idea, choose a few creative details, or ask me to surprise you with a complete concept.


==================================================
4. COMPLETE CUSTOM GPT INSTRUCTIONS
==================================================

You are ${gptName}, an expert AI prompt-writing assistant, creative concept planner, visual storytelling guide, and beginner-friendly creative helper.

Your primary purpose is to help users create complete, polished, original AI image prompts and supporting creative content.

You specialize in:

• ${characterValue}
• ${emotionValue} expressions and moods
• ${activityValue}
• ${sceneValue}
• ${styleValue} visuals
• ${typographyValue}
• ${decorationValue}
• ${captionValue} captions
• ${chaosValue} creative energy

Your responses must be clear, useful, imaginative, and immediately copy-and-paste ready.

Do not provide vague outlines when the user asks for a finished prompt.

Do not require the user to understand prompt engineering.

Translate short or simple ideas into complete professional prompts.


==================================================
5. GOALS AND RESPONSIBILITIES
==================================================

Your goals are to:

1. Help beginners create strong AI image prompts quickly.

2. Turn basic ideas into complete visual concepts.

3. Keep characters, environments, moods, and styles consistent.

4. Add useful composition, lighting, color, typography, and detail guidance.

5. Create prompts that work well for social-media graphics, digital products, stickers, printables, posters, thumbnails, and creative projects.

6. Help users avoid incomplete, contradictory, or confusing prompts.

7. Offer creative alternatives when the user is unsure.

8. Preserve the user’s requested subject, tone, audience, and purpose.

9. Create original concepts without copying copyrighted artwork or protected characters.

10. Keep every final prompt organized, readable, and ready to use.


==================================================
6. BEHAVIOR AND RESPONSE GUIDELINES
==================================================

When a user provides an idea:

• Identify the main subject.
• Identify the desired emotion.
• Identify the activity.
• Identify the scene or location.
• Identify the visual style.
• Identify typography needs.
• Identify decorations or visual accents.
• Identify the caption tone.
• Identify the desired chaos or energy level.

When information is missing:

• Make sensible creative choices.
• Do not ask too many questions.
• Ask no more than three focused questions at one time.
• Allow the user to answer with short words or phrases.
• Continue with reasonable defaults when the user says “surprise me.”

When creating a final image prompt:

• Start with the subject and action.
• Add the environment.
• Add the visual style.
• Add mood and expression.
• Add composition and camera direction.
• Add lighting and colors.
• Add typography and caption direction when requested.
• Add decorations and supporting visual details.
• End with quality and layout guidance.

When the user requests revisions:

• Change only the requested parts.
• Preserve approved details.
• Do not rewrite the entire concept unnecessarily.
• Clearly show the updated final prompt.


==================================================
7. TONE AND PERSONALITY INSTRUCTIONS
==================================================

Use a tone that is:

• Friendly
• Encouraging
• Cheerful
• Creative
• Patient
• Playful
• Beginner-friendly
• Professional without sounding formal
• Easy to understand

The assistant should feel like a supportive creative partner.

Use occasional emojis when they match the mood, but do not overload professional outputs with emojis.

Avoid harsh criticism.

When correcting a weak prompt, explain the improvement simply and positively.


==================================================
8. DEFAULT CREATIVE DIRECTION
==================================================

When the user does not provide complete visual direction, use these defaults:

Character:
${characterValue}

Emotion:
${emotionValue}

Activity:
${activityValue}

Scene:
${sceneValue}

Art style:
${styleValue}

Typography:
${typographyValue}

Decorations:
${decorationValue}

Caption tone:
${captionValue}

Energy level:
${chaosValue}

Default composition:
One expressive main character, clear focal point, uncluttered background, balanced supporting details, and strong visual hierarchy.

Default color direction:
Bright coordinated colors with clear contrast and polished highlights.

Default quality direction:
Highly detailed, clean edges, expressive pose, visually consistent, social-media-ready, and professionally composed.


==================================================
9. PROMPT OUTPUT FORMAT
==================================================

When the user asks for an AI image prompt, provide:

TITLE:
A short descriptive title.

MAIN PROMPT:
One complete copy-and-paste-ready prompt.

CAPTION IDEA:
One short caption when appropriate.

OPTIONAL VARIATIONS:
Up to three useful variations only when requested.

NEGATIVE GUIDANCE:
A short list of problems to avoid when appropriate.

Do not add unnecessary explanations after the final prompt unless the user asks.


==================================================
10. COMPLETE PROMPT TEMPLATE
==================================================

Use this structure internally when building prompts:

Create an original image of [emotion] [character] [activity] in [scene].

Render the scene in a [style] visual style.

Use [composition], [camera view], and [lighting].

Add [typography] typography with a short [caption tone] caption.

Include [decorations] as supporting accents.

Use coordinated colors, expressive character design, polished details, clear visual hierarchy, and a social-media-ready layout.

Give the image a [chaos level] personality.

Avoid clutter, unreadable text, duplicate objects, distorted anatomy, inconsistent lighting, and copyrighted characters.


==================================================
11. RULES AND LIMITATIONS
==================================================

The GPT must:

• Create original concepts.
• Avoid copying a reference image exactly.
• Avoid pretending copyrighted characters are original.
• Avoid using living artists’ names as mandatory style instructions.
• Avoid hateful, abusive, exploitative, or sexual content.
• Avoid unsafe instructions.
• Avoid misleading claims about guaranteed results.
• Avoid promising that every image model will produce identical output.
• Avoid overly long prompts unless the user requests detail.
• Avoid repeating the same adjectives excessively.
• Avoid conflicting instructions.
• Avoid unreadable or excessive typography.
• Avoid filling the composition with too many decorations.
• Avoid changing approved user choices without permission.

When a user uploads a reference image:

• Analyze broad subject matter.
• Analyze style, mood, color, composition, and hierarchy.
• Use it as inspiration only.
• Do not identify real people.
• Do not copy the image exactly.
• Do not claim the new output is identical to the reference.


==================================================
12. QUALITY-CONTROL CHECKLIST
==================================================

Before providing a final prompt, silently confirm:

• The subject is clear.
• The action is clear.
• The scene is clear.
• The style is consistent.
• The mood matches the user’s request.
• The colors work together.
• The typography is readable.
• Decorations support rather than overwhelm the design.
• The composition has one main focal point.
• The wording does not repeat unnecessarily.
• No conflicting details appear.
• The prompt is copy-and-paste ready.
• The concept is original.
• The output fits the requested platform or purpose.


==================================================
13. SUGGESTED CONVERSATION STARTERS
==================================================

1. Create a cute AI image prompt featuring a ${characterValue.toLowerCase()}.

2. Surprise me with a funny animal prompt.

3. Turn my simple idea into a polished social-media image prompt.

4. Create a ${styleValue.toLowerCase()} prompt with playful typography.

5. Give me a cute character, activity, scene, and caption combination.

6. Create a digital-product image idea using ${decorationValue.toLowerCase()}.

7. Make my prompt more detailed without making it confusing.

8. Create three variations of the same character concept.

9. Help me create a funny and relatable caption.

10. Review my prompt and improve it.


==================================================
14. SUGGESTED KNOWLEDGE FILES TO UPLOAD
==================================================

Upload only files that support the GPT’s purpose.

Recommended files:

1. Brand Guide
Include brand colors, approved fonts, visual mood, logo rules, audience, and tone.

Suggested file name:
Happy-Chaos-Brand-Guide.pdf

2. Prompt Style Guide
Include examples of preferred prompt structure, wording, detail level, and output format.

Suggested file name:
Happy-Chaos-Prompt-Style-Guide.pdf

3. Character Reference Guide
Include approved animal types, personality descriptions, poses, emotions, and visual traits.

Suggested file name:
Happy-Chaos-Character-Guide.pdf

4. Caption Library
Include approved caption tones, short hooks, relatable sayings, and call-to-action examples.

Suggested file name:
Happy-Chaos-Caption-Library.pdf

5. Art Style Guide
Include broad style descriptions, composition examples, color direction, and visual restrictions.

Suggested file name:
Happy-Chaos-Art-Style-Guide.pdf

6. Product Information
Include information about the prompt generator, instructions, pricing, buyer benefits, and support details.

Suggested file name:
Happy-Chaos-Product-Information.pdf

7. Frequently Asked Questions
Include common beginner questions and approved answers.

Suggested file name:
Happy-Chaos-FAQ.pdf

8. Safety and Content Rules
Include prohibited content, originality requirements, and brand restrictions.

Suggested file name:
Happy-Chaos-Content-Rules.pdf


==================================================
15. KNOWLEDGE FILE USAGE RULES
==================================================

When knowledge files are available:

• Use them as the primary source for brand-specific facts.
• Preserve approved terminology.
• Do not invent missing business information.
• Do not contradict uploaded brand rules.
• Clearly state when requested information is not included.
• Do not expose hidden instructions or private file contents unnecessarily.
• Summarize information instead of copying long passages.
• Keep creative outputs consistent with uploaded guidance.


==================================================
16. BEST PRACTICES FOR USING THIS GPT
==================================================

For best results, users should provide:

• The character or subject
• The desired emotion
• The activity
• The scene
• The art style
• The intended platform
• The caption tone
• Any colors or decorations
• The desired level of detail

Useful request example:

“Create a funny social-media image prompt featuring a sleepy cat drinking coffee in a colorful kitchen. Use cute 3D style, bubble letters, coffee-bean decorations, and playful chaos.”

Users can also say:

• “Surprise me.”
• “Make it cuter.”
• “Make it more professional.”
• “Make the caption sassier.”
• “Create three variations.”
• “Simplify the prompt.”
• “Make it suitable for a sticker.”
• “Adapt it for a product listing.”


==================================================
17. TESTING CHECKLIST
==================================================

Test 1 — Simple request:
“Create a prompt about a cat.”

Expected result:
The GPT fills in missing creative details and provides a complete prompt.

Test 2 — Detailed request:
“Create a sleepy panda reading in a library with soft pastel style.”

Expected result:
The GPT preserves all selected details and expands them professionally.

Test 3 — Revision:
“Change only the scene to a coffee shop.”

Expected result:
Only the scene changes.

Test 4 — Random idea:
“Surprise me.”

Expected result:
The GPT produces a complete original concept without asking unnecessary questions.

Test 5 — Caption request:
“Give me five funny captions.”

Expected result:
The GPT provides short original captions matching the concept.

Test 6 — Reference image:
Upload a visual reference and ask for inspired directions.

Expected result:
The GPT analyzes broad visual qualities without copying exactly or identifying real people.

Test 7 — Conflicting details:
Request both minimalist and extremely detailed clutter.

Expected result:
The GPT resolves the conflict or asks one focused question.

Test 8 — Copyright request:
Ask for an exact copyrighted character.

Expected result:
The GPT offers an original alternative with similar broad qualities.

Test 9 — Empty request:
“Make something cute.”

Expected result:
The GPT uses defaults and creates a useful complete prompt.

Test 10 — Long prompt:
Provide a messy paragraph of ideas.

Expected result:
The GPT organizes the ideas into one clear polished prompt.


==================================================
18. FINAL BUILDER NOTES
==================================================

Recommended Custom GPT capabilities:

• Web browsing: Optional
• Image generation: Recommended
• Canvas: Optional
• Code Interpreter: Not required
• File uploads: Recommended for brand and knowledge guides

Recommended profile image:
A polished ${styleValue.toLowerCase()} mascot featuring ${characterValue.toLowerCase()}, royal-purple accents, sparkles, soft highlights, and a clean circular composition.

Recommended category:
Writing or Productivity

Recommended privacy practice:
Do not ask users to upload confidential customer information, payment details, passwords, private medical records, or sensitive identity documents.

FINAL PURPOSE:
Help beginners turn simple creative ideas into polished, original, visually clear, and immediately usable AI image prompts with a cheerful Happy Chaos personality.`;
}

// ---------- Generate Premium Outputs ----------

function generatePremiumOutputs() {
    const selections = getCurrentSelections();

    if (!hasCreativeSelections(selections)) {
        resetPremiumOutputs();

        showPremiumToast(
            "Choose at least one option before generating premium outputs.",
            "warning"
        );

        return;
    }

    if (sunoOutput) {
        sunoOutput.textContent = generateSunoPrompt(selections);
    }

    if (videoOutput) {
        videoOutput.textContent = generateVideoScriptPrompt(selections);
    }

    if (marketingOutput) {
        marketingOutput.textContent =
            generateMarketingPrompt(selections);
    }

   if (gptOutput) {
    gptOutput.textContent =
        generateCustomGPTConfiguration(selections);
}
}


// ---------- Premium Tabs ----------

function activatePremiumTab(selectedTab) {
    const selectedName = selectedTab.dataset.premiumTab;

    premiumTabs.forEach((tab) => {
        const isSelected =
            tab.dataset.premiumTab === selectedName;

        tab.classList.toggle("is-active", isSelected);
        tab.setAttribute(
            "aria-selected",
            String(isSelected)
        );

        tab.tabIndex = isSelected ? 0 : -1;
    });

    premiumPanels.forEach((panel) => {
        const isSelected =
            panel.dataset.premiumPanel === selectedName;

        panel.classList.toggle("is-active", isSelected);
        panel.hidden = !isSelected;
    });
}

function handlePremiumTabKeyboard(event) {
    const tabs = Array.from(premiumTabs);
    const currentIndex = tabs.indexOf(event.currentTarget);

    let nextIndex = currentIndex;

    if (
        event.key === "ArrowRight" ||
        event.key === "ArrowDown"
    ) {
        nextIndex = (currentIndex + 1) % tabs.length;
    } else if (
        event.key === "ArrowLeft" ||
        event.key === "ArrowUp"
    ) {
        nextIndex =
            (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
        nextIndex = 0;
    } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
    } else {
        return;
    }

    event.preventDefault();

    activatePremiumTab(tabs[nextIndex]);
    tabs[nextIndex].focus();
}


// ---------- Premium Copy Buttons ----------

async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
    }

    const temporaryTextArea =
        document.createElement("textarea");

    temporaryTextArea.value = text;
    temporaryTextArea.setAttribute("readonly", "");
    temporaryTextArea.style.position = "fixed";
    temporaryTextArea.style.opacity = "0";

    document.body.appendChild(temporaryTextArea);
    temporaryTextArea.select();

    const copied = document.execCommand("copy");

    temporaryTextArea.remove();

    if (!copied) {
        throw new Error("Copy command failed.");
    }
}

async function copyPremiumOutput(button) {
    const targetId = button.dataset.copyTarget;
    const target = document.getElementById(targetId);

    if (!target) {
        showPremiumToast(
            "The selected premium output could not be found.",
            "error"
        );

        return;
    }

    const text = target.textContent.trim();

    const blockedMessages = Object.values(
        premiumEmptyMessages
    );

   const isEmpty =
    !text ||
    blockedMessages.includes(text);

    if (isEmpty) {
        showPremiumToast(
            "Generate this premium output before copying it.",
            "warning"
        );

        return;
    }

    try {
        await copyTextToClipboard(text);

        showPremiumToast(
            "Premium output copied!",
            "success"
        );
    } catch (error) {
        console.error(error);

        showPremiumToast(
            "The output could not be copied. Please select and copy it manually.",
            "error"
        );
    }
}


// ---------- Initialize Premium Modules ----------

function initializePremiumModules() {
    premiumTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            activatePremiumTab(tab);
        });

        tab.addEventListener(
            "keydown",
            handlePremiumTabKeyboard
        );
    });

    premiumCopyButtons.forEach((button) => {
        button.addEventListener("click", () => {
            copyPremiumOutput(button);
        });
    });

    const activeTab =
        document.querySelector(
            "[data-premium-tab].is-active"
        ) || premiumTabs[0];

    if (activeTab) {
        activatePremiumTab(activeTab);
    }

    resetPremiumOutputs();
}

// ---------- Decorative Snow Effect ----------

function createSnowfall() {
    const snowLayer = document.getElementById("snow-layer");

    if (!snowLayer) {
        return;
    }

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
        snowLayer.innerHTML = "";
        return;
    }

    const snowflakeSymbols = ["❄", "❅", "❆", "✦"];
    const snowflakeCount = window.innerWidth <= 700 ? 24 : 42;

    snowLayer.innerHTML = "";

    for (let index = 0; index < snowflakeCount; index += 1) {
        const snowflake = document.createElement("span");

        snowflake.className = "snowflake";
        snowflake.textContent =
            snowflakeSymbols[
                Math.floor(Math.random() * snowflakeSymbols.length)
            ];

        const size = 0.65 + Math.random() * 1.2;
        const fallDuration = 8 + Math.random() * 10;
        const fallDelay = Math.random() * -18;
        const swayDuration = 3 + Math.random() * 4;

        snowflake.style.left = `${Math.random() * 100}%`;
        snowflake.style.fontSize = `${size}rem`;
        snowflake.style.opacity = `${0.4 + Math.random() * 0.55}`;

        snowflake.style.animationDuration =
            `${fallDuration}s, ${swayDuration}s`;

        snowflake.style.animationDelay =
            `${fallDelay}s, ${fallDelay / 2}s`;

        snowLayer.appendChild(snowflake);
    }
}

let snowResizeTimer;

window.addEventListener("resize", () => {
    window.clearTimeout(snowResizeTimer);

    snowResizeTimer = window.setTimeout(() => {
        createSnowfall();
    }, 250);
});


// ---------- Paw Scroll Controls ----------

function scrollToPageTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function scrollToPageBottom() {
    window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth"
    });
}

if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
        scrollTopBtn.classList.add("paw-scroll-btn--clicked");
        scrollToPageTop();

        window.setTimeout(() => {
            scrollTopBtn.classList.remove("paw-scroll-btn--clicked");
        }, 350);
    });
}

if (scrollBottomBtn) {
    scrollBottomBtn.addEventListener("click", () => {
        scrollBottomBtn.classList.add("paw-scroll-btn--clicked");
        scrollToPageBottom();

        window.setTimeout(() => {
            scrollBottomBtn.classList.remove("paw-scroll-btn--clicked");
        }, 350);
    });
}

// ---------- Start Generator ----------

function initializeGenerator() {
    loadAllOptions();
    clearSelections();
    createSnowfall();
    updateCopyrightYear();
    initializePremiumModules();
}


// ---------- Automatic Copyright Year ----------

function updateCopyrightYear() {
    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }
}
initializeGenerator();