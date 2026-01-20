
var question;
function handleAudio(question) {
	console.log("running script");
	var playImage = '<div style="text-align: center;"><img id="pbscAudioPlay" src="https://pbsc.colgate.edu/img/play.png" style="cursor: pointer; padding: 1em; border: 2px solid blue;" onclick="playAudio();"></div>';
	question.hideNextButton();
	jQuery("source").removeAttr('type');
	jQuery(".QuestionText").append(playImage);
	jQuery("audio").hide();
	jQuery("audio").on('play', function() { console.log("Playing audio now"); jQuery("#pbscAudioPlay").hide(); });
	jQuery("audio").on('ended', function() { console.log("Audio complete, proceeding"); question.showNextButton(); question.clickNextButton(); } );
}

function playAudio() {
	jQuery("audio")[0].play();
}

Qualtrics.SurveyEngine.addOnReady(function() {
	var audioElements = jQuery("audio");
	if (audioElements.length > 0) {
		handleAudio(this);
	}
});