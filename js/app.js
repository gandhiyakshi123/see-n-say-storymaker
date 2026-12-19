/* Group Name:- GP Summer 2022
Group Members:- Sanskar Parihar
  				Yakshi Gandhi
   				Bhvya Walia
    			Nishtha Patel    */

// Assignment 1 | COMP1073 Client-Side JavaScript

/* Variables
-------------------------------------------------- */
// Browser speech synthesis, if this browser supports it
var synth = window.speechSynthesis || null;

// Arrays for the Buttons
const number1 = ["The turkey", "Mom", "Dad", "The dog", "My teacher", "The elephant", "The cat"];
const number2 = ["sat on", "ate", "danced with", "saw", "doesn't like", "kissed"];
const number3 = ["a funny", "a scary", "a goofy", "a slimy", "a barking", "a fat"];
const number4 = ["goat", "monkey", "fish", "cow", "frog", "bug", "worm"];
const number5 = ["on the moon", "on the chair", "in my spaghetti", "in my soup", "on the grass", "in my shoes"];

const wordGroups = [number1, number2, number3, number4, number5];
const partLabels = ["Button 1 (who)", "Button 2 (action)", "Button 3 (describing word)", "Button 4 (what)", "Button 5 (where)"];

// Buttons and output areas
var speakButton = document.getElementById('speakBtn');
var wordButtons = [
	document.getElementById('btn1'),
	document.getElementById('btn2'),
	document.getElementById('btn3'),
	document.getElementById('btn4'),
	document.getElementById('btn5')
];
var button6 = document.getElementById('btn6'); // Create a Story
var button7 = document.getElementById('btn7'); // Create Random Story
var button8 = document.getElementById('btn8'); // Reset
var storyOutput = document.getElementById('story');
var messageOutput = document.getElementById('message');

// The five chosen parts of the sentence (empty until picked)
var storyParts = ["", "", "", "", ""];

/* Functions
-------------------------------------------------- */
function speakNow(string) {
	if (!synth || typeof SpeechSynthesisUtterance === 'undefined') {
		return false;
	}
	// Stop anything already speaking, then speak the new text
	synth.cancel();
	var utterThis = new SpeechSynthesisUtterance(string);
	synth.speak(utterThis);
	return true;
}

function returnRandomValue(array) {
	return Math.floor(Math.random() * array.length);
}

function missingPartLabels() {
	var missing = [];
	for (var i = 0; i < storyParts.length; i++) {
		if (!storyParts[i]) {
			missing.push(partLabels[i]);
		}
	}
	return missing;
}

function isStoryComplete() {
	return missingPartLabels().length === 0;
}

// Join the chosen parts into a sentence. With finalize = true the
// sentence gets a capital first letter and a full stop.
function buildSentence(finalize) {
	var sentence = storyParts.filter(function (part) { return part; }).join(" ");
	if (finalize && sentence) {
		sentence = sentence.charAt(0).toUpperCase() + sentence.slice(1);
		if (!/[.!?]$/.test(sentence)) {
			sentence += ".";
		}
	}
	return sentence;
}

function showStory(finalize) {
	storyOutput.textContent = buildSentence(finalize);
}

function showMessage(text) {
	if (messageOutput) {
		messageOutput.textContent = text;
	}
}

// Speak the finished story, or explain visibly why it cannot be spoken yet
function speakStory() {
	if (!isStoryComplete()) {
		showMessage("Your story isn't finished yet. Please pick: " + missingPartLabels().join(", ") + " — or press Create a Story and I'll fill in the missing parts for you.");
		return;
	}
	var sentence = buildSentence(true);
	showStory(true);
	if (speakNow(sentence)) {
		showMessage("Speaking your story: " + sentence);
	} else {
		showMessage("Sorry, this browser can't speak out loud. Your story is: " + sentence);
	}
}

/* Event Listeners
-------------------------------------------------- */
// Speak Story button: reads the current complete story aloud
speakButton.onclick = function () {
	speakStory();
};

// Buttons 1-5: pick a random word for that part of the sentence
wordButtons.forEach(function (button, index) {
	button.onclick = function () {
		storyParts[index] = wordGroups[index][returnRandomValue(wordGroups[index])];
		showStory(false);
		showMessage("");
		speakNow(storyParts[index]);
	};
});

// Create a Story: finish the sentence. Any parts not picked yet are
// filled in randomly, then the completed story is shown and spoken.
button6.onclick = function () {
	var filledIn = [];
	for (var i = 0; i < storyParts.length; i++) {
		if (!storyParts[i]) {
			storyParts[i] = wordGroups[i][returnRandomValue(wordGroups[i])];
			filledIn.push(partLabels[i]);
		}
	}
	var sentence = buildSentence(true);
	showStory(true);
	var note = filledIn.length
		? "I filled in " + filledIn.join(", ") + " for you. "
		: "";
	if (speakNow(sentence)) {
		showMessage(note + "Your story is ready: " + sentence);
	} else {
		showMessage(note + "Your story is ready: " + sentence + " (This browser can't speak it out loud.)");
	}
};

// Create Random Story: pick every part at random, show it and speak it
button7.onclick = function () {
	for (var i = 0; i < storyParts.length; i++) {
		storyParts[i] = wordGroups[i][returnRandomValue(wordGroups[i])];
	}
	var sentence = buildSentence(true);
	showStory(true);
	if (speakNow(sentence)) {
		showMessage("Here's a random story: " + sentence);
	} else {
		showMessage("Here's a random story: " + sentence + " (This browser can't speak it out loud.)");
	}
};

// Reset: clear every part and start over
button8.onclick = function () {
	storyParts = ["", "", "", "", ""];
	if (synth) {
		synth.cancel();
	}
	storyOutput.textContent = "";
	showMessage("Story cleared. Press Buttons 1 to 5 to build a new one.");
};
