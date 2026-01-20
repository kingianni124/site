var thisQuestion = null;
var jQuery = jQuery.noConflict();
Qualtrics.SurveyEngine.addOnReady(function() {
	thisQuestion = this;
	if (jQuery("video").length > 0) {
		setTimeout(function() {thisQuestion.disableNextButton();}, 200);
		jQuery("video").removeAttr('controls');
		jQuery("video").removeAttr('autoplay');
		jQuery("video").on('click', function() { this.play(); });
		jQuery("video").on('ended', function() {
			jQuery(".QuestionText").css('display','none');
			thisQuestion.enableNextButton();
		} );
	}
});