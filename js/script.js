// =====================================
// Happy Chaos Prompt Maker
// script.js
// =====================================

// ---------- Elements ----------

const character = document.getElementById("character");
const emotion = document.getElementById("emotion");
const activity = document.getElementById("activity");
const style = document.getElementById("style");
const caption = document.getElementById("caption");

const generateBtn = document.getElementById("generate-btn");
const randomBtn = document.getElementById("random-btn");
const clearBtn = document.getElementById("clear-btn");
const copyBtn = document.getElementById("copy-btn");

const output = document.getElementById("prompt-output");

const presetButtons = document.querySelectorAll(".preset-btn");

// ---------- Option Data ----------

const data = {

    character: [
        "Cat",
        "Dog",
        "Duck",
        "Fox",
        "Panda"
    ],

    emotion: [
        "Happy",
        "Sleepy",
        "Grumpy",
        "Excited",
        "Mischievous"
    ],

    activity: [
        "Drinking Coffee",
        "Reading",
        "Gaming",
        "Painting",
        "Relaxing"
    ],

    style: [
        "Cute 3D",
        "Cartoon",
        "Clay",
        "Plush",
        "Storybook"
    ],

    caption: [
        "Funny",
        "Cute",
        "Relatable",
        "Sarcastic",
        "Wholesome"
    ]

};

// ---------- Presets ----------

const presets = {

    "☕ Morning Chaos": {
        character: "Cat",
        emotion: "Sleepy",
        activity: "Drinking Coffee",
        style: "Cute 3D",
        caption: "Funny"
    },

    "💼 Work Struggles": {
        character: "Panda",
        emotion: "Grumpy",
        activity: "Reading",
        style: "Cartoon",
        caption: "Relatable"
    },

    "📚 Cozy Weekend": {
        character: "Fox",
        emotion: "Happy",
        activity: "Relaxing",
        style: "Storybook",
        caption: "Wholesome"
    }

};

// ---------- Random ----------

function randomItem(array){

    return array[Math.floor(Math.random()*array.length)];

}

function randomizeSelections(){

    character.value = randomItem(data.character);
    emotion.value = randomItem(data.emotion);
    activity.value = randomItem(data.activity);
    style.value = randomItem(data.style);
    caption.value = randomItem(data.caption);

}

// ---------- Generate Prompt ----------

function generatePrompt(){

    const prompt =
`A ${emotion.value.toLowerCase()} ${character.value.toLowerCase()} ${activity.value.toLowerCase()}.

Create the image as a ${style.value.toLowerCase()} illustration.

Add playful typography and a ${caption.value.toLowerCase()} caption.

Cute composition, bright colors, expressive character, highly detailed, social-media-ready artwork.`;

    output.textContent = prompt;

}

// ---------- Clear ----------

function clearSelections(){

    character.selectedIndex = 0;
    emotion.selectedIndex = 0;
    activity.selectedIndex = 0;
    style.selectedIndex = 0;
    caption.selectedIndex = 0;

    output.textContent = "Your prompt will appear here...";

}

// ---------- Copy ----------

function copyPrompt(){

    const text = output.textContent;

    if(text === "Your prompt will appear here..."){

        alert("Generate a prompt first.");

        return;

    }

    navigator.clipboard.writeText(text);

    alert("Prompt copied!");

}

// ---------- Presets ----------

presetButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const preset = presets[button.textContent.trim()];

        if(!preset) return;

        character.value = preset.character;
        emotion.value = preset.emotion;
        activity.value = preset.activity;
        style.value = preset.style;
        caption.value = preset.caption;

        generatePrompt();

    });

});

// ---------- Events ----------

generateBtn.addEventListener("click",generatePrompt);

randomBtn.addEventListener("click",()=>{

    randomizeSelections();

    generatePrompt();

});

clearBtn.addEventListener("click",clearSelections);

copyBtn.addEventListener("click",copyPrompt);

// ---------- Startup ----------

clearSelections();