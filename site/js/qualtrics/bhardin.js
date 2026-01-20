var loadTime;
var clicked = {};
//Qualtrics.SurveyEngine.addOnload(timeQuestion);

function timeQuestion() {
loadTime = new Date();
	var qid = this.getQuestionInfo().QuestionID;
	var startValue = Qualtrics.SurveyEngine.getJSEmbeddedData(qid+'_time');
	if (startValue != undefined) {
		this.questionclick = function(event, element) {
			if (!clicked[qid]) {
				var clickTime = new Date();
				var timeDiff = clickTime.getTime() - loadTime.getTime();
				Qualtrics.SurveyEngine.setJSEmbeddedData(qid+'_time',timeDiff);
				clicked[qid] = true;
				console.log('Clicked '+qid+' at '+timeDiff);
			}
		}
	}
	var debug = Qualtrics.SurveyEngine.getJSEmbeddedData('debug');
	if (debug != undefined && debug > 0) {
		jQuery(".QuestionText").append('<p>My ID is '+qid+'</p>');
	}
}