var balloonCount = 10;
var curBalloon = 1;
var curPumps = 0;
var totalPumps = 0;
var curMoney = 0;
var totalMoney = 0;

var curBalloonMax = 0;

var balloonBaseSize = '300%';
var balloonBaseNum = 300;
var balloonIncrease = 10;
var maxPumpsPerBalloon = 30;

var moneyFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

var targetElementId = 'BARTContainer';
var question;
var targetElement;
var bartContainer = document.createElement('div');
bartContainer.id = 'bartContainer';
bartContainer.style.width = '512px';
bartContainer.style.height = '512px';
bartContainer.style.fontSize = '0.8em';
bartContainer.style.display = 'grid';
bartContainer.style.gridTemplateColumns = '384px 128px';

var balloonContainer = document.createElement('div');
balloonContainer.style.width = '384px';
balloonContainer.style.height = '384px';
balloonContainer.style.display = 'flex';
balloonContainer.style.justifyContent = 'center';
balloonContainer.style.alignItems = 'center';
balloonContainer.style.fontSize = balloonBaseSize;
balloonContainer.textContent = '🎈';

bartContainer.appendChild(balloonContainer);

var infoContainer = document.createElement('div');
infoContainer.style.width = '128px';
infoContainer.style.height = '384px';
infoContainer.style.display = 'grid';
infoContainer.style.gridTemplateRows = '1.5em 20% 1.5em 1.5em 1.5em auto';

bartContainer.appendChild(infoContainer);

var balloonNumberView = document.createElement('div');
balloonNumberView.style.textAlign = 'center';
balloonNumberView.textContent = 'Balloon X/X';

infoContainer.appendChild(balloonNumberView);

var infoSpacer = document.createElement('div');
infoContainer.appendChild(infoSpacer);

var curPumpsView = document.createElement('div');
curPumpsView.style.textAlign = 'center';
curPumpsView.textContent = 'X pumps';

infoContainer.appendChild(curPumpsView);

var curMoneyView = document.createElement('div');
curMoneyView.style.textAlign = 'center';
curMoneyView.textContent = 'Cur: $X.XX';

infoContainer.appendChild(curMoneyView);

var totalMoneyView = document.createElement('div');
totalMoneyView.style.textAlign = 'center';
totalMoneyView.textContent = 'Total: $X.XX';

infoContainer.appendChild(totalMoneyView);

var controlContainer = document.createElement('div');
controlContainer.style.width = '512px';
controlContainer.style.height = '128px';
controlContainer.style.gridColumnStart = 'span 2';
controlContainer.style.display = 'grid';
controlContainer.style.gridTemplateColumns = '33% 33% 33%';
controlContainer.style.justifyItems = 'center';
controlContainer.style.justifyContent = 'space-around';

bartContainer.appendChild(controlContainer);

var inflateButton = document.createElement('button');
inflateButton.setAttribute('type','button');
inflateButton.textContent = 'Inflate Balloon';
inflateButton.onclick = inflateBalloon;

controlContainer.appendChild(inflateButton);

var collectButton = document.createElement('button');
collectButton.setAttribute('type','button');
collectButton.textContent = 'Collect Cash';
collectButton.onclick = collectCash;

controlContainer.appendChild(collectButton);

var nextButton = document.createElement('button');
nextButton.setAttribute('type','button');
nextButton.textContent = 'Next Balloon';
nextButton.style.visibility = 'hidden';
nextButton.onclick = nextBalloon;

controlContainer.appendChild(nextButton);

function updateView() {
	balloonNumberView.textContent = 'Balloon ' + curBalloon + '/' + balloonCount;
	curPumpsView.textContent = curPumps + ' pumps';
	
	curMoneyView.textContent = 'Cur: ' + moneyFmt.format(curMoney);
	totalMoneyView.textContent = 'Total: ' + moneyFmt.format(totalMoney);
}

function checkFinished() {
	if (curBalloon == balloonCount) {
		nextButton.textContent = 'Finish';
		nextButton.onclick = finishBart;
	}
}

function inflateBalloon() {
	curPumps++;
	totalPumps++;
	if (curPumps > curBalloonMax) {
		curMoney = 0;
		balloonContainer.style.fontSize = balloonBaseSize;
		balloonContainer.textContent = 'POP!';
		inflateButton.style.visibility = 'hidden';
		collectButton.style.visibility = 'hidden';
		checkFinished();
		nextButton.style.visibility = 'visible';
	} else {
		curMoney += 0.05;
		balloonContainer.style.fontSize = (balloonBaseNum + (balloonIncrease * curPumps)) + '%';
	}
	
	updateView();
}

function nextBalloon() {
	curPumps = 0;
	curBalloon++;
	curBalloonMax = Math.ceil(Math.random() * maxPumpsPerBalloon);
	balloonContainer.textContent = '🎈';
	nextButton.style.visibility = 'hidden';
	inflateButton.style.visibility = 'visible';
	collectButton.style.visibility = 'visible';
	
	updateView();
}

function collectCash() {
	totalMoney += curMoney;
	curMoney = 0;
	balloonContainer.style.fontSize = balloonBaseSize;
	inflateButton.style.visibility = 'hidden';
	collectButton.style.visibility = 'hidden';
	checkFinished();
	nextButton.style.visibility = 'visible';
	
	updateView();
}

function finishBart() {
	Qualtrics.SurveyEngine.setJSEmbeddedData('bartPumps', totalPumps);
	question.enableNextButton();
	question.clickNextButton();
}

Qualtrics.SurveyEngine.addOnload(function() {
	targetElement = document.getElementById(targetElementId);
	if (targetElement) {
		question = this;
		this.disableNextButton();
		curBalloonMax = Math.ceil(Math.random() * maxPumpsPerBalloon);
		targetElement.appendChild(bartContainer);
		updateView();
	}
});