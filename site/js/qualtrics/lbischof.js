var videoElements = jQuery("video");
var question;
if (videoElements.length > 0) {
	Qualtrics.SurveyEngine.addOnReady(function() {
		question = this;
		jQuery(".QuestionBody").hide();
		this.hideNextButton();
		videoElements.removeAttr('controls');
		videoElements.removeAttr('autoplay');
		videoElements.on('click', function() { this.play(); });
		videoElements.on('ended', function() {
			videoElements.css('display','none');
			question.showNextButton();
			jQuery(".QuestionBody").show();
		} );
	});
}