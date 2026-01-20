var thisQuestion;
var jQuery = jQuery.noConflict();
Qualtrics.SurveyEngine.addOnReady(function() {
	thisQuestion = this;
	if (jQuery("video").length > 0) {
		setTimeout(function() {thisQuestion.disableNextButton();}, 200);
		jQuery(".Slider").hide();
		jQuery("video").prop("volume",0);
		jQuery("video").removeAttr('controls');
		jQuery("video").removeAttr('autoplay');
		jQuery("video").on('click', function() { this.play(); });
		jQuery("video").on('ended', function() {
			jQuery("video").css('display','none');
			jQuery(".track").css('width','100%');
			jQuery(".Slider").show();
			thisQuestion.enableNextButton();
		} );
	}
});