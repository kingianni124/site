var jQuery = jQuery.noConflict();
var thisQuestion = null;
Qualtrics.SurveyEngine.addOnload(function()
{
		console.log("On Load: Audio ["+jQuery("audio").length+"] Video ["+jQuery("video").length+"]");
});
Qualtrics.SurveyEngine.addOnReady(function()
{
	/*Place your JavaScript here to run when the page loads*/
	if (thisQuestion == null) {
		thisQuestion = this;
		console.log("On Ready: Audio ["+jQuery("audio").length+"] Video ["+jQuery("video").length+"]");
		if (jQuery("audio").length > 0 || jQuery("video").length > 0) {
			thisQuestion.disableNextButton();
		}
		if (jQuery("audio").length > 0) {
			jQuery("audio").on('play', nowPlaying);
			jQuery("audio").on('ended', 'afterAudio' );
		}
		if (jQuery("video").length > 0) {
			//jQuery('<img class="newburyPlayButton" src="https://pbsc.colgate.edu/images/play-button.png" style="width: 128px; height: 128px;">').insertBefore("video");
			jQuery("video").attr('poster', 'https://pbsc.colgate.edu/images/play-button.png');
			jQuery("video").removeAttr('controls');
			jQuery("video").removeAttr('autoplay');
			jQuery("video").on('click', function() { this.play(); });
			jQuery("video").on('ended', function() {
				jQuery("video").css('display','none');
				thisQuestion.enableNextButton();
				jQuery(".QuestionBody").css('display','');
				thisQuestion.clickNextButton();
			} );
		}
	}

});
function afterAudio() {
	$("#NextButton").css('display','');
	$(".QuestionBody").css('display','');
	thisQuestion.clickNextButton();
}
function nowPlaying() {
	jQuery("audio").css('display','none');
}