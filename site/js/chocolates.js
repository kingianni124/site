var barNames = ["Omnom", "Dick Taylor", "Cacaotier Gokan", "Friis-Holm Chokolade", "Michel Cluizel", "Q'uma", "Acalli", "Pralus Tablette Melissa", "Mike & Becky", "Soklet"];
var barDescriptions = ["Origin: Nicaragua<br/>Cacao Content: 50%<br/> Tasting notes: fudgy, hints of red berry and walnut<br/>Ingredients: Organic cocoa beans from Nicaragua, organic cane sugar, cocoa butter, Icelandic milk powder, sunflower lecithin.", "Origin: Single estate akesson <br/>Cacao content: 58%<br/>Tasting notes: A perfect blend of Humboldt County Dairy and Madagascar cacao with notes of dried prunes, almond butter, and caramel<br/>Ingredients: Organic Cacao, organic cane sugar, milk powder, cocoa butter", "Origin: Vietnam<br/>Cacao content: 50%<br/>Tasting notes: milky smoothness, hints of vanilla and fragrant flower<br/>Ingredients: Single origin cocoa beans, organic cane sugar, cocoa butter, milk powder, sunflower lecithin.", "Origin: O’Payo, Peru<br/>Cacao content: 50%<br/>Tasting notes: round taste of cocoa, hints of tropical fruit and cream caramel<br/>Ingredients: Roasted cocoa beans, cocoa butter, milk and sugar", "Origin: Plantation “Mangaro”, Madagascar<br/>Cacao content: 50%<br/>Tasting notes: notes of caramel, exotic fruits, and honey with a light lingering flavor of sultanas<br/>Ingredients: whole milk powder, cocoa, cocoa butter, sugar, cocoa butter, Bourbon vanilla pod", "Origin: Peru and Venezuela<br/>Cacao content: 50%<br/>Tasting notes: notes of fruity plum aromas, bread flavor, mellow texture<br/>Ingredients: organic cocoa beans, organic cane sugar, organic cocoa butter, milk powder", "Origin: Blend of El Platanal (Peru) and Norandino Tumbes (Peru).<br/>Cacao Content: 51%<br/>Tasting Notes: Luxuriously creamy, hints of nut butter and caramel.<br/>Ingredients: Organic cacao, cane sugar, cocoa butter, organic milk.", "Origins: Mixed<br/>Cacao Content: 45%<br/>Tasting Notes: notes of roasted almond, honey and caramel sweetness<br/>Ingredients: cocoa, sugar, pure cocoa butter, non-GMO soy lecithin", "Origin: Congo<br/>Cacao content: 50%<br/>Tasting Notes: Fudgy, butter scotch notes, with a nice cacao push at the end<br/>Ingredients: bean-to-bar cocoa beans, milk powder, cane sugar, cocoa butter", "Origin: Anamalais, India<br/>Cacao content: 55%<br/>Tasting Notes: creamy notes and mellowly mouthfeel with addition of ghee <br/>Ingredients: Cocoa beans, cocoa butter, cane sugar, ghee, milk powder "
];
var barImages = ["Omnom.jpg", "Dick Taylor.jpg", "CacaotierGokan.jpg", "Friis-Holm-Chokolade.jpg", "Michel_Cluizel 50.jpg", "Q'uma.png", "Acalli_Barataria_blend.jpg", "Pralus_Tablette_Melissa.jpg", "Mike_and_Becky.jpg", "soklet.jpg"];

var curId = -1;

var selectedChocolate = -1;

var displayOrder = [];

function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function setUpChocolates() {
	for (var i=0; i<barImages.length; i++) {
		displayOrder.push(i);
	}
	displayOrder = shuffle(displayOrder);
	for (var i=0; i<barImages.length; i++) {
		$j("#chocolate-image-"+i).attr("src","https://pbsctest.colgate.edu/images/chocolates/"+barImages[i]);
		$j("#chocolate-image-"+i).css("text-align","center");
		$j("#chocolate-name-"+i).text(barNames[i]);
		$j("#chocolate-details-"+i).html(barDescriptions[i]);
		$j("#chocolate-details-"+i).append('<p style="text-align: center;"><button onclick="details('+i+');">Show Image</button></p>');
	}
	if (question) {
		question.disableNextButton();
		question.hideChoices();
	}
	displayChocolate(0);
}

function displayChocolate(id) {
	$j("#chocolate-"+displayOrder[curId]).css("display","");
	$j("#chocolate-"+displayOrder[id]).css("display","block");
	curId = id;
}

function nextChocolate() {
	var newId = curId + 1;
	if (newId > barNames.length-1) {
		newId = 0;
	}
	displayChocolate(newId);
}

function previousChocolate() {
	var newId = curId - 1;
	if (newId < 0) {
		newId = barNames.length-1;
	}
	displayChocolate(newId);
}

function details(id) {
	if ($j("#chocolate-details-"+id).css("display") == "none") {
		$j("#chocolate-details-"+id).css("display","block");
		$j("#chocolate-image-"+id).css("display","none");
	} else {
		$j("#chocolate-details-"+id).css("display","none");
		$j("#chocolate-image-"+id).css("display","");
	}
}

function selectChocolate(id) {
	selectedChocolate = id;
	$j("#allChocolates").css('display','none');
	$j("#confirm-name").text(barNames[id]);
	$j("#confirmation").css('display','block');
}

function cancelChocolate() {
	selectedChocolate = -1;
	$j("#allChocolates").css('display','block');
	$j("#confirm-name").text('this chocolate');
	$j("#confirmation").css('display','none');
}

function confirmChocolate() {
	question.setChoiceValue(selectedChocolate+1, true);
	question.clickNextButton();
}