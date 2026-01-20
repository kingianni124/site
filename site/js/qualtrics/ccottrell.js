/* TODO
- Timer per question
- Hide next button, replace with our own
	- Or just use onNext? Check it.
- When they click next or time out, give them feedback, right or wrong
- Add page, check score
- 
*/
var $j = jQuery.noConflict();

var difficulty = '';
var totalTime = { 'easy': 7, 'hard': 5 };
var totalQuestions = { 'easy': 4, 'hard': 7 };
var answers;
var tasknum;

var time = -1;
var questions = -1;
var questionNum = 0;

var thisQuestion;

var countdownTimer = -1;
var first = true;
var timerAtSet = 'none';

$j(function() {

});

function startQuestion(q) {
	if (difficulty == 'difficult') {
		difficulty = 'hard';
	}
	console.log('Starting question '+q.questionId);
	if (first) {
	console.log('First time '+q.questionId);
		first = false;
		thisQuestion = q;
		if (questionNum == 'x') {
			questionNum = 1;
		} else {
			questionNum = parseInt(questionNum) + 1;
		}
		Qualtrics.SurveyEngine.addOnPageSubmit(onNext);
		thisQuestion.hideNextButton();
		time = totalTime[difficulty];
		questions = totalQuestions[difficulty];
		
		$j("#"+thisQuestion.questionId).append('<div style="display: grid; grid-template-columns: 60px auto 60px;"><div id="pbscTimer" style="background-color: grey; color: white; border: 3px inset darkgray; padding: 15px; border-radius: 0.5em; width: 60px; font-size: 30px; text-align: center;">'+time+'</div><div id="spacer" style="text-align: center;"></div><div id="next"><button style="border: none; color: #fff; font-size: 18px; padding: 8px 20px; border-radius: 4px; cursor: pointer; margin: 0; text-align: center; text-decoration: none; -webkit-appearance: none; transition: background .3s; background-color: #821019;" type="button" onclick="pbscNext();">→</button></div></div><div id="debug"></div>');
		if (countdownTimer < 0) {
			timerAtSet = 'Timer: ' + time;
			countdownTimer = setTimeout(updateTimer, 1000);
			console.log("Created timer "+countdownTimer);
		}
	} else {
		console.log('Subsequent time '+q.questionId);
	}
}

function updateTimer() {
	if (time <= 0) {
		if ($j("input.QR-"+thisQuestion.questionId).val() != "") {
			Qualtrics.SurveyEngine.setEmbeddedData('success'+tasknum,'yes');
			//$j("#debug").append('<p>Success! ['+$j("input.QR-"+thisQuestion.questionId).val()+']</p>');
		} else {
			Qualtrics.SurveyEngine.setEmbeddedData('success'+tasknum,'no');
			//$j("#debug").append('<p>Fail! ['+$j("input.QR-"+thisQuestion.questionId).val()+']</p>');
		}
		clearTimeout(countdownTimer);
		console.log('Cleared timer '+countdownTimer);
		//thisQuestion.clickNextButton();
		pbscNext();
		//$j("#debug").append('<p>NEXT</p>');
		console.log('Going to next from '+questionNum+'!')
		return;
	}
	time--;
	$j("#pbscTimer").text(time);
	//$j("#debug").append('<p>'+timerAtSet+'</p>');
	console.log(questionNum+': '+timerAtSet)
	timerAtSet = 'Timer: ' + time;
	countdownTimer = setTimeout(updateTimer, 1000);
	console.log("Created timer "+countdownTimer);
}

function pbscNext() {
	clearTimeout(countdownTimer);
	console.log('Cleared timer '+countdownTimer);
	$j("#next").html('');
	$j("#pbscTimer").html('').css('border','').css('background-color','');
	var response = $j("input.QR-"+thisQuestion.questionId).val().toLowerCase();
	$j("input.QR-"+thisQuestion.questionId).attr('disabled','disabled');
	var feedback = 'Wrong';
	if (answers.includes(response)) {
		feedback = 'Correct';
		$j("input.QR-"+thisQuestion.questionId).val(answers[0]);
	}
	$j("#spacer").text(feedback);
	countdownTimer = setTimeout(function() { $j("input.QR-"+thisQuestion.questionId).removeAttr('disabled'); thisQuestion.clickNextButton(); thisQuestion.showNextButton(); }, 1000);
	console.log("Created timer "+countdownTimer);
}

function onNext(type) {
	Qualtrics.SurveyEngine.setEmbeddedData('questionNum',questionNum);
	clearTimeout(countdownTimer);
	console.log('Cleared timer '+countdownTimer);
	if (questionNum >= questions) {
		if (time > 0 || $j("input.QR-"+thisQuestion.questionId).val() != "") {
			Qualtrics.SurveyEngine.setEmbeddedData('success'+tasknum,'yes');
			//$j("#debug").append('<p>Success 3! ['+$j("input.QR-"+thisQuestion.questionId).val()+']</p>');
		} else {
			Qualtrics.SurveyEngine.setEmbeddedData('success'+tasknum,'no');
			//$j("#debug").append('<p>Fail 3! ['+$j("input.QR-"+thisQuestion.questionId).val()+']</p>');
		}
	}
}