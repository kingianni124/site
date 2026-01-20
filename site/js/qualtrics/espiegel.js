var wordList = [ "time", "people", "year", "way", "thing", "man", "day", "life", "woman", "world", "child", "school", "state", "family", "president" ];
var wordIndex = 0;
var question;

function nextWord() {
	jQuery("#wordDisplay").text(wordList[wordIndex]);
	wordIndex++;
	
	setTimeout(nextFixation, 1500);
}

function nextFixation() {
	if (wordIndex > wordList.length) {
		jQuery("#wordDisplay").text(' ');
		setTimeout(endWords, 15000);
		return;
	}
	
	jQuery("#wordDisplay").text("+");
	
	setTimeout(nextWord, 1500);
}

function endWords() {
	question.showNextButton();
	question.clickNextButton();
}

function startWords() {
	jQuery("audio").removeAttr('controls'); 
	jQuery("audio").css('display','none');
	jQuery("#wordDisplay").css('height','5em');
	jQuery("#wordDisplay").css('margin-top','1em');
	jQuery("#wordDisplay").text(' ');
	jQuery("#wordDisplay").css('text-align','center');
	jQuery("#wordDisplay").css('font-size', '800%');
	
	setTimeout(nextFixation, 15000);
}

function startResponse() {
	jQuery("audio").removeAttr('controls'); 
	jQuery("audio").css('display','none');
	jQuery(".QuestionBody").show();
}