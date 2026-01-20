var $j = jQuery.noConflict();
var thisQuestion = null;
$j(function() {
	if ($j("video").length > 0) {
		$j("#NextButton").css('display','none');
		$j(".QuestionBody").css('display','none');
		$j("video").removeAttr('controls');
		$j("video").on('click', function() { this.play(); });
		$j("video").on('ended', afterVideo );
	}
});
function afterVideo() {
	$j("video").css('display','none');
	$j("#NextButton").css('display','');
	$j(".QuestionBody").css('display','');
	thisQuestion.clickNextButton();
}