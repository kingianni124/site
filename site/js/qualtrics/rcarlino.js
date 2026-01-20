
var question;
function handleAudio() {
	console.log("running script");
	var playImage = '<div style="text-align: center;"><img id="pbscAudioPlay" src="https://pbsc.colgate.edu/img/play.png" style="cursor: pointer; padding: 1em; border: 2px solid blue;" onclick="playAudio();"></div>';
	question.hideNextButton();
	jQuery(playImage).insertAfter("audio");
	jQuery("audio").hide();
	jQuery("audio").on('play', function() { jQuery("#pbscAudioPlay").hide(); });
	jQuery("audio").on('ended', function() { question.showNextButton(); question.clickNextButton(); } );
}

function playAudio() {
	jQuery("audio")[0].play();
}