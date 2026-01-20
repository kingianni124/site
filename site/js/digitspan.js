function DigitSpanTest(options) {
	// check whether valid options parameter was passed
	if (typeof options !== 'object') options = {};

	// set current length to starting value
	this.length = (typeof options.startingLength === 'undefined') ? 4 : options.startingLength;

	// set available symbols that compose the sequences
	this.symbols = (typeof options.symbols === 'undefined') ? 
		['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'] : // default symbols
		options.symbols; // settings

	// generate new sequence
	this.length--;
	this.next();
}

DigitSpanTest.prototype.getSequence = function() {
	return [...this.sequence];
};

DigitSpanTest.prototype.getTargetSequence = function(mode) {
    switch (mode) {
        case DigitSpanTest.modes.DEFAULT:
            return this.getSequence();
        case DigitSpanTest.modes.REVERSED:
            return this.getSequence().reverse();
        case DigitSpanTest.modes.ORDERED:
            return this.getSequence().sort();
        default:
            throw new Error(`Invalid mode '${mode}'.`);
    }
};

DigitSpanTest.prototype.next = function() {
	this.length++;
	this.sequence = this.generateSequence();
};

// generates a new sequence using the available symbols and returns it
DigitSpanTest.prototype.generateSequence = function() {
	var sequence = [];
	for (var i = 0; i < this.length; i++) {
		var index = Math.floor(Math.random() * this.symbols.length);
		sequence.push(this.symbols[index])
	}
	return sequence;
};

DigitSpanTest.modes = {
    DEFAULT: 0,
    REVERSED: 1,
    ORDERED: 2
};


// sound class from https://stackoverflow.com/questions/11330917/how-to-play-a-mp3-using-javascript
function Sound(source, volume, loop) {
    this.source = source;
    this.volume = volume;
    this.loop = loop;
    var son;
    this.son = son;
    this.finish = false;

    this.stop = function() {
        document.body.removeChild(this.son);
    };

    this.start = function() {
        if (this.finish) return false;
        this.son = document.createElement("embed");
        this.son.setAttribute("src", this.source);
        this.son.setAttribute("hidden", "true");
        this.son.setAttribute("volume", this.volume);
        this.son.setAttribute("autostart", "true");
        this.son.setAttribute("loop", this.loop);
        document.body.appendChild(this.son);
    };

    this.remove = function() {
        document.body.removeChild(this.son);
        this.finish = true;
    };

    this.init = function(volume, loop) {
        this.finish = false;
        this.volume = volume;
        this.loop = loop;
    };
}

jQuery(function() {
	// ui elements
	var previewDiv = jQuery('#sequence-preview'), 
		lengthDiv = jQuery('#sequence-length'), 
		userInput = jQuery('#primary-input'), 
		primaryButton = jQuery('#primary-btn'),
		repeatButton = jQuery('#repeat-btn'),
		infoDiv = jQuery('#info-output'),
		progress = jQuery('#primary-progress-bar'),
		speedInput = jQuery('#speed-millis'),
		startingLengthInput = jQuery('#starting-length'),
		audioEnabledCheckbox = jQuery('#audio-enabled'),
		testModeSelect = jQuery('#test-mode');

	// digit test object
	var test = null;
	var symbolIndex = 0;
	var speed = 1000; // milliseconds between symbols
	var defaultStartingLength = 4, lastLength = 0;
	var audioEnabled = true, visualEnabled = true;
	var testMode = DigitSpanTest.modes.DEFAULT;

	var state = "loaded"; // possible states: ["loaded", "started", "success"]

	var audio = {};
	for (var i = 0; i < 10; i++) {
		var iStr = i + '';
		audio[iStr] = new Audio('audio/numbers/' + i + '.mp3');
	}

	function nextLength(startingLength) {
		state = "started";
		if (test === null) {
			test = new DigitSpanTest({ startingLength: startingLength});
			infoDiv.html('Test started. Try to remember the digits! Subsequently, type them into the input field.');
		}
		else {
			test.next();
		}
		lastLength = test.getSequence().length;
		updateSequenceLength();
		setDisabled(userInput, true);
		setDisabled(primaryButton, true);
		setDisabled(repeatButton, true);
		primaryButton.html('Next');
		symbolIndex = 0;
		showNextSymbol();
	}

	// called after the entire sequence was shown
	function sequenceShown() {
		previewDiv.html('...');
		symbolIndex = 0;
		setDisabled(userInput, false);
		setDisabled(repeatButton, false);
		userInput.focus();
		progress.css('width', 0);
	}

	function showNextSymbol() {
		var symbol = test.getSequence()[symbolIndex];

		// The following if statement is a trick that makes the audio playback work on Chrome on Android.
		// Only after a user interaction (click) can sound be played. Therefore all required sound objects are being created, started and paused right away.
		// That way they can be used at later callbacks and playback is not blocked.
		if (symbolIndex === 0 && audioEnabled) {
			for (var i = 0; i < test.getSequence().length; i++) {
				var loopSymbol = test.getSequence()[i];
				if (typeof audio[loopSymbol] !== 'undefined') {
					audio[loopSymbol].volume = 0;
					audio[loopSymbol].play();
				}
			}
		}

		// show visual information, if enabled
		previewDiv.html(visualEnabled ? symbol : '...');

		// play corresponding sound
		if (audioEnabled && typeof audio[symbol] !== 'undefined') {
			audio[symbol].volume = 1;
			audio[symbol].currentTime = 0;
			audio[symbol].play();
		}

		symbolIndex++;

		// update progress bar
		progress.css('width', symbolIndex / test.getSequence().length * 100 + "%");

		if (symbolIndex >= test.getSequence().length) {
			setTimeout(sequenceShown, speed);
		}
		else {
			setTimeout(showNextSymbol.bind(this), speed);
		}
	}

	function failed() {
		infoDiv.html(`You have failed at a digit sequence length of ${test.getSequence().length}. ` +
			`The shown sequence was "${test.getSequence()}" and you should have entered "${test.getTargetSequence(testMode)}".`);
		setDisabled(userInput, true);
		setDisabled(primaryButton, false);
		setDisabled(repeatButton, false);
		primaryButton.focus();
		state = "loaded";
		test = null;
		primaryButton.html('Restart');
		setDisabled(repeatButton, false);
	}

	function checkUserInput(input) {
		const targetChar = test.getTargetSequence(testMode)[symbolIndex];
		if (input == targetChar) {
			symbolIndex++;

			// update progress bar
			progress.css('width', symbolIndex / test.getSequence().length * 100 + "%");
			if (symbolIndex >= test.getSequence().length) {
				state = "success";
				setDisabled(primaryButton, false);
				setDisabled(repeatButton, false);
				primaryButton.focus();
				setDisabled(userInput, true);
			}
		}
		else {
			failed();
		}
	}

	// ui events
	primaryButton.on('click', function() {
		switch (state) {
			case "loaded": 
				nextLength(defaultStartingLength);
				break;
			case "success":
				nextLength(defaultStartingLength);
				break;
		}
	});

	repeatButton.on('click', function() {
		test = null;
		nextLength(lastLength);
	});


	userInput.on('keydown', function(event) {
		if (test === null) return;
		checkUserInput(event.key);
		clearInput();
	});

	testModeSelect.on('change', function() {
		var newModeInput = testModeSelect.val();
		var val2mode = {
			'default': DigitSpanTest.modes.DEFAULT,
			'reversed': DigitSpanTest.modes.REVERSED,
			'ordered': DigitSpanTest.modes.ORDERED
		};
		if (!newModeInput in val2mode) {
			throw new Error(`Invalid test mode selected '${newModeInput}`);
		}
		testMode = val2mode[newModeInput];
	}).trigger('change');


	// settings
	// audio enabled or disabled
	audioEnabledCheckbox.on('change', function() {
		audioEnabled = jQuery(this).is(':checked');
	});

	// input speed, i.e. time between two symbols in milliseconds
	speedInput.on('change', function() {
		var newVal = parseInt(jQuery(this).val());
		if (newVal > 0) {
			speed = newVal;
		}
	}).trigger('change');

	// sequence length after restart
	startingLengthInput.on('change', function() {
		var newVal = parseInt(jQuery(this).val());
		if (newVal > 0) {
			defaultStartingLength = newVal;
		}
	}).trigger('change');

	infoDiv.html("Hit start to run the digit span test.");
	setDisabled(primaryButton, false);


	// helper functions

	function setDisabled(element, disabled) {
		if (disabled) {
			return element.attr('disabled', 'disabled');
		}
		element.removeAttr('disabled');
	}

	function updateSequenceLength() {
		if (test === null) {
			return lengthDiv.html(' ');
		}
		lengthDiv.html(test.getSequence().length + " symbols");
	}

	function clearInput() {
		userInput.val('');
	}
})();