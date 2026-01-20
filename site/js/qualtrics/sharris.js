Qualtrics.SurveyEngine.addOnload(function()
{
	if (jQuery(".QuestionBody img").attr("alt") == "Red dot 500") {
		/*Place your JavaScript here to run when the page loads*/
		this.disableNextButton();
		jQuery(".QuestionBody img").css('width','500px').css('height','500px');
		jQuery(".QuestionBody").css('height','512px');
		jQuery(".QuestionBody img").hide();
	}

});

Qualtrics.SurveyEngine.addOnReady(function()
{
	if (jQuery(".QuestionBody img").attr("alt") == "Red dot 500") {
		/*Place your JavaScript here to run when the page is fully displayed*/
		var delay = 2000 + Math.floor(Math.random() * 8000);
		var pvtCount = parseInt('${e://Field/pvtCount}');
					
		Qualtrics.SurveyEngine.setEmbeddedData('pvtCount', pvtCount);
		Qualtrics.SurveyEngine.setEmbeddedData("onsetDelay"+pvtCount, delay);
	
		function disNext(elementId) {jQuery("#"+elementId).prop('disabled',true);}
		var question = this;
		setTimeout(function() { question.enableNextButton(); jQuery(".QuestionBody img").show(); }, delay);
		disNext.defer('NextButton');
	
		var pvtTotalTime = parseInt('${e://Field/pvtTotalTime}');
		pvtTotalTime += delay;
		Qualtrics.SurveyEngine.setEmbeddedData('pvtTotalTime', pvtTotalTime);
	}

});