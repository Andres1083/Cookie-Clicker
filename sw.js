/* Modo sin conexión: guarda el juego en el dispositivo.
   Con internet siempre se usa la versión más nueva del código; sin internet, la guardada. */
var CACHE='cookie-offline-v1';
var CORE=["mobile.html", "index.html", "base64.js", "main.js", "cloud-save.js", "showads.js", "excanvas.compiled.js", "loc/EN.js", "loc/ES.js", "minigameGarden.js", "minigameGrimoire.js", "minigameMarket.js", "minigamePantheon.js", "DungeonGen.js", "dungeons.js", "ajax.js"];
var ASSETS=["fonts/a.woff2", "fonts/b.woff2", "fonts/c.woff2", "fonts/d.woff2", "fonts/e.woff2", "img/AQWorlds_CookieClicker_300x40.png", "img/BGgarden.jpg", "img/BGgrimoire.jpg", "img/BGmarket.jpg", "img/BGpantheon.jpg", "img/CookieClickerLogoTiny.png", "img/DashnetLogoTiny.png", "img/alchemylab.png", "img/alchemylabBackground.png", "img/alteredGrandma.png", "img/alternateGrandma.png", "img/antiGrandma.png", "img/antimattercondenser.png", "img/antimattercondenserBackground.png", "img/aqworldsbanner.jpg", "img/ascendBox.png", "img/ascendInfo.png", "img/ascendSlot.png", "img/ascendWisp.png", "img/ascendedBakingPod.png", "img/bank.png", "img/bankBackground.png", "img/bankGrandma.png", "img/bgBW.jpg", "img/bgBlack.jpg", "img/bgBlue.jpg", "img/bgCandy.jpg", "img/bgChoco.jpg", "img/bgChocoDark.jpg", "img/bgCoarse.jpg", "img/bgFoil.jpg", "img/bgGold.jpg", "img/bgMint.jpg", "img/bgMoney.jpg", "img/bgMoneyChart.jpg", "img/bgPaint.jpg", "img/bgPink.jpg", "img/bgPurple.jpg", "img/bgRed.jpg", "img/bgSilver.jpg", "img/bgSky.jpg", "img/bgSnowy.jpg", "img/bgSpectrum.jpg", "img/bgStars.jpg", "img/bgWhite.jpg", "img/bgYellowBlue.jpg", "img/blackGradient.png", "img/blackGradientLeft.png", "img/blackGradientSmallTop.png", "img/bracketPanelLeftS.png", "img/bracketPanelRightS.png", "img/brainyGrandma.png", "img/brokenCookie.png", "img/brokenCookieHalo.png", "img/brownStripes.png", "img/brownStripesLeftEdge.png", "img/buildings.png", "img/bunnies.png", "img/bunnyGrandma.png", "img/buttonTile.jpg", "img/caramelWave.png", "img/chancemaker.png", "img/chancemakerBackground.png", "img/chocolateMilkWave.png", "img/clayBG.jpg", "img/cloneGrandma.png", "img/contract.png", "img/control.png", "img/cookieShadow.png", "img/cookieShower1.png", "img/cookieShower2.png", "img/cookieShower3.png", "img/cortex.png", "img/cortexBackground.png", "img/cosmicGrandma.png", "img/cursor.png", "img/darkNoise.jpg", "img/darkNoise.png", "img/darkNoiseTopBar.jpg", "img/dashnetLogo.png", "img/discord.png", "img/dragon.png", "img/dragonBG.png", "img/dragonBG2.png", "img/dragonFrame.png", "img/dungeonDot.png", "img/dungeonFactory.png", "img/dungeonFoes.png", "img/dungeonHeroes.png", "img/dungeonIcons.png", "img/dungeonItems.png", "img/dungeonMapFactory.jpg", "img/dungeonOverlay.png", "img/dungeonPictos.gif", "img/dungeonPictos.png", "img/dungeonTiles.png", "img/easterEggs.png", "img/elfGrandma.png", "img/empty.png", "img/emptyFrame.png", "img/factory.png", "img/factoryBackground.png", "img/familiars.png", "img/fangamerClicker.png", "img/fangamerClickerPic.png", "img/farm.png", "img/farmBackground.png", "img/farmerGrandma.png", "img/favicon.ico", "img/featherLeft.png", "img/featherRight.png", "img/filler.png", "img/flare.png", "img/flareGold.png", "img/flareSuckRed.png", "img/fractalEngine.png", "img/fractalEngineBackground.png", "img/frameBorder.png", "img/frostedReindeer.png", "img/gardenPlants.png", "img/gardenPlots.png", "img/gardenTip.png", "img/girlscoutChip.png", "img/girlscoutCrumb.png", "img/girlscoutDoe.png", "img/girlscoutLucky.png", "img/glint.jpg", "img/glint.png", "img/goldCookie.png", "img/goldCookieWreath.png", "img/grandma.png", "img/grandmaBackground.png", "img/grandmas1.jpg", "img/grandmas2.jpg", "img/grandmas3.jpg", "img/grandmasGrandma.png", "img/grimoireBG.png", "img/heartStorm.png", "img/heartStormWrath.png", "img/hearts.png", "img/heavenRing1.jpg", "img/heavenRing2.jpg", "img/heavenlyMoney.png", "img/heraldFlag.png", "img/icon.ico", "img/icon.png", "img/icons.png", "img/idleverse.png", "img/idleverseBackground.png", "img/imperfectCookie.png", "img/index.html", "img/infoBG.png", "img/infoBGfade.png", "img/javascriptconsole.png", "img/javascriptconsoleBackground.png", "img/levelUp.png", "img/linkDash.png", "img/linkPulse.gif", "img/linkPulse.png", "img/lockOff.png", "img/lockOn.png", "img/luckyGrandma.png", "img/mapBG.jpg", "img/mapIcons.png", "img/marbleBG.jpg", "img/marshmallows.png", "img/messageBG.png", "img/metaGrandma.png", "img/milk.png", "img/milkBanana.png", "img/milkBlack.png", "img/milkBlackcurrant.png", "img/milkBlood.png", "img/milkBlueFire.png", "img/milkBlueberry.png", "img/milkCaramel.png", "img/milkCherry.png", "img/milkChocolate.png", "img/milkCoconut.png", "img/milkCoffee.png", "img/milkCol1Mask.jpg", "img/milkCol2Mask.jpg", "img/milkDarkMask.jpg", "img/milkDragonfruit.png", "img/milkFXbubbles.jpg", "img/milkFire.png", "img/milkGold.png", "img/milkGreenFire.png", "img/milkHazelnut.png", "img/milkHoney.png", "img/milkLicorice.png", "img/milkLime.png", "img/milkMaple.png", "img/milkMask.png", "img/milkMelon.png", "img/milkMint.png", "img/milkOrange.png", "img/milkPeach.png", "img/milkPlain.png", "img/milkRaspberry.png", "img/milkRose.png", "img/milkSoy.png", "img/milkSpiced.png", "img/milkStars.png", "img/milkStrawberry.png", "img/milkTea.png", "img/milkVanilla.png", "img/milkWave.png", "img/milkZebra.png", "img/mine.png", "img/mineBackground.png", "img/minerGrandma.png", "img/money.png", "img/mysticBG.jpg", "img/nest.png", "img/orangeWave.png", "img/panelBG.png", "img/panelGradientBottom.png", "img/panelGradientLeft.png", "img/panelGradientRight.png", "img/panelGradientTop.png", "img/panelHorizontal.png", "img/panelMenu.png", "img/panelMenu2.png", "img/panelMenu3.png", "img/panelVertical.png", "img/pantheonBG.png", "img/parade.png", "img/patreon.png", "img/perfectCookie.png", "img/pieFill.png", "img/playsaurusLogo.png", "img/playsaurusbanner1.png", "img/playsaurusbanner2.png", "img/playsaurusbanner3.png", "img/pointGlow.gif", "img/pointyLad.png", "img/portal.png", "img/portalBackground.png", "img/portraitChip.png", "img/portraitCrumb.png", "img/portraitDoe.png", "img/portraitLucky.png", "img/prestigeBar.jpg", "img/prestigeBarCap.png", "img/prism.png", "img/prismBackground.png", "img/rainbowGrandma.png", "img/raspberryWave.png", "img/ripple.png", "img/roundFrameBorder.png", "img/roundedPanelBG.png", "img/roundedPanelBGS.png", "img/roundedPanelLeft.png", "img/roundedPanelLeftS.png", "img/roundedPanelRight.png", "img/roundedPanelRightS.png", "img/santa.png", "img/scriptGrandma.png", "img/selectTarget.png", "img/sentientFurnace.png", "img/shadedBorders.png", "img/shadedBordersGold.png", "img/shadedBordersRed.png", "img/shadedBordersSoft.png", "img/shimmeringVeil.png", "img/shine.png", "img/shineGold.png", "img/shineRed.png", "img/shineSpoke.png", "img/shinyWinkler.png", "img/shinyWrinkler.png", "img/shinyWrinklerBits.png", "img/shipment.png", "img/shipmentBackground.png", "img/smallCookies.png", "img/smallDollars.png", "img/snow.jpg", "img/snow2.jpg", "img/snow2Wrath.jpg", "img/spamCookies.gif", "img/sparkles.jpg", "img/spellBG.png", "img/spinnyBig.png", "img/spinnySmall.png", "img/spookyCookie.png", "img/starbg.jpg", "img/storeTile.jpg", "img/sugarLump.png", "img/temple.png", "img/templeBackground.png", "img/templeGrandma.png", "img/timemachine.png", "img/timemachineBackground.png", "img/timerBars.png", "img/tingusgoose.png", "img/tinyEyeEmpty.png", "img/tinyEyeOff.png", "img/tinyEyeOn.png", "img/tinyglobe.gif", "img/tinyglobeSheet.gif", "img/topbarDiv.png", "img/topbarMobile.png", "img/topbarPS.png", "img/topbarSteam.png", "img/topbarSwitch.png", "img/topbarXbox.png", "img/transmutedGrandma.png", "img/turnInto.png", "img/upgradeFrame.png", "img/upgradeFrameHeavenly.png", "img/upgradeFrameOld.png", "img/upgradeFrameShadowOld.png", "img/upgradeHighlight.jpg", "img/upgradeHighlight.png", "img/upgradeSelector.png", "img/weeHoodie.png", "img/winkler.png", "img/winterFrame.png", "img/winterWinkler.png", "img/winterWrinkler.png", "img/witchGrandma.png", "img/wizardtower.png", "img/wizardtowerBackground.png", "img/workerGrandma.png", "img/wrathContract.png", "img/wrathCookie.png", "img/wrathCookieWreath.png", "img/wrinkler.png", "img/wrinklerBits.png", "img/wrinklerBitsOld.png", "img/wrinklerBlink.png", "img/wrinklerGooglies.png", "img/wrinklerShadow.png", "img/you.png", "img/youAddons.png", "img/youBackground.png", "img/youLight.png", "snd/bomp.mp3", "snd/buy1.mp3", "snd/buy2.mp3", "snd/buy3.mp3", "snd/buy4.mp3", "snd/buyHeavenly.mp3", "snd/cashIn.mp3", "snd/cashIn2.mp3", "snd/cashOut.mp3", "snd/charging.mp3", "snd/chime.mp3", "snd/choir.mp3", "snd/click1.mp3", "snd/click2.mp3", "snd/click3.mp3", "snd/click4.mp3", "snd/click5.mp3", "snd/click6.mp3", "snd/click7.mp3", "snd/clickOff.mp3", "snd/clickOff2.mp3", "snd/clickOn.mp3", "snd/clickOn2.mp3", "snd/clickb1.mp3", "snd/clickb2.mp3", "snd/clickb3.mp3", "snd/clickb4.mp3", "snd/clickb5.mp3", "snd/clickb6.mp3", "snd/clickb7.mp3", "snd/cookieBreak.mp3", "snd/cymbalCrash.mp3", "snd/cymbalRev.mp3", "snd/fortune.mp3", "snd/freezeGarden.mp3", "snd/giftGet.mp3", "snd/giftSend.mp3", "snd/growl.mp3", "snd/harvest1.mp3", "snd/harvest2.mp3", "snd/harvest3.mp3", "snd/index.html", "snd/jingle.mp3", "snd/jingleClick.mp3", "snd/levelPrestige.mp3", "snd/page.mp3", "snd/pop1.mp3", "snd/pop2.mp3", "snd/pop3.mp3", "snd/powerClick1.mp3", "snd/powerClick1b.mp3", "snd/powerClick2.mp3", "snd/powerClick2b.mp3", "snd/powerClick3.mp3", "snd/powerClick3b.mp3", "snd/powerShimmer.mp3", "snd/powerSquish.mp3", "snd/powerSquish1.mp3", "snd/powerSquish2.mp3", "snd/powerSquish3.mp3", "snd/press.mp3", "snd/roarOn.mp3", "snd/roarOn2.mp3", "snd/sell1.mp3", "snd/sell2.mp3", "snd/sell3.mp3", "snd/sell4.mp3", "snd/shimmerClick.mp3", "snd/smallCymbalCrash.mp3", "snd/smallTick.mp3", "snd/snarl.mp3", "snd/spell.mp3", "snd/spellFail.mp3", "snd/spirit.mp3", "snd/squeak1.mp3", "snd/squeak2.mp3", "snd/squeak3.mp3", "snd/squeak4.mp3", "snd/squish1.mp3", "snd/squish2.mp3", "snd/squish3.mp3", "snd/squish4.mp3", "snd/switch.mp3", "snd/swooshIn.mp3", "snd/swooshOut.mp3", "snd/thud.mp3", "snd/tick.mp3", "snd/tickOff.mp3", "snd/till1.mp3", "snd/till2.mp3", "snd/till3.mp3", "snd/tillb1.mp3", "snd/tillb2.mp3", "snd/tillb3.mp3", "snd/toneTick.mp3", "snd/upgrade.mp3"];
var EXTRA=['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'];

// La clave ignora el "?v=..." para que cualquier versión pedida encuentre la copia.
function keyFor(url)
{
	var u=new URL(url,self.registration.scope);
	var path=u.pathname;
	if (/\/mobile$/.test(path)) path+='.html';
	if (path.slice(-1)==='/') path+='index.html';
	return u.origin+path;
}
function save(url,response)
{
	if (!response || response.status!==200) return Promise.resolve();
	return caches.open(CACHE).then(function(cache){return cache.put(keyFor(url),response);});
}
function download(url)
{
	return fetch(url,{cache:'reload'}).then(function(response)
	{
		if (response.status!==200) throw new Error(url+' '+response.status);
		return save(url,response);
	});
}

self.addEventListener('install',function(event)
{
	var queue=ASSETS.concat(EXTRA);
	// Los opcionales van de pocos en pocos; si uno falla se guardará cuando se use.
	function next()
	{
		if (!queue.length) return Promise.resolve();
		return download(queue.shift()).catch(function(){}).then(next);
	}
	event.waitUntil(Promise.all(CORE.map(download)).then(function()
	{
		return Promise.all([next(),next(),next(),next(),next(),next()]);
	}).then(function(){return self.skipWaiting();}));
});

self.addEventListener('activate',function(event)
{
	event.waitUntil(caches.keys().then(function(names)
	{
		return Promise.all(names.filter(function(name){return name.indexOf('cookie-offline-')===0 && name!==CACHE;}).map(function(name){return caches.delete(name);}));
	}).then(function(){return self.clients.claim();}));
});

// Safari pide el audio por tramos; se recorta la copia completa.
function slice(request,response)
{
	var match=/bytes=(\d*)-(\d*)/.exec(request.headers.get('range')||'');
	if (!match || response.status!==200) return response;
	return response.arrayBuffer().then(function(data)
	{
		var size=data.byteLength;
		var start=match[1]?+match[1]:Math.max(0,size-(+match[2]||0));
		var end=match[1]&&match[2]?Math.min(+match[2],size-1):size-1;
		return new Response(data.slice(start,end+1),{status:206,headers:{
			'Content-Type':response.headers.get('Content-Type')||'application/octet-stream',
			'Content-Range':'bytes '+start+'-'+end+'/'+size,
			'Content-Length':String(end-start+1),
			'Accept-Ranges':'bytes'}});
	});
}

self.addEventListener('fetch',function(event)
{
	var request=event.request;
	if (request.method!=='GET') return;
	var url=new URL(request.url);
	var local=url.origin===self.location.origin;
	// Todo lo demás (por ejemplo la nube de Supabase) va directo a internet.
	if (!local && EXTRA.indexOf(request.url)===-1) return;
	var cached=caches.open(CACHE).then(function(cache){return cache.match(keyFor(request.url));});

	if (!local || /\/(img|snd|fonts)\//.test(url.pathname))
	{
		// Imágenes y sonidos: primero la copia guardada, y se renueva por detrás.
		var fresh=null;
		event.respondWith(cached.then(function(hit)
		{
			if (!hit)
			{
				return fetch(request).then(function(response){event.waitUntil(save(request.url,response.clone()));return response;});
			}
			if (!request.headers.get('range')) event.waitUntil(download(request.url).catch(function(){}));
			return slice(request,hit);
		}));
		return;
	}

	// Código y páginas: primero internet; si no hay o tarda más de 4 s, la copia.
	var network=fetch(request).then(function(response)
	{
		var copy=response.clone();
		return save(request.url,copy).catch(function(){}).then(function(){return response;});
	});
	event.waitUntil(network.catch(function(){}));
	event.respondWith(cached.then(function(hit)
	{
		if (!hit) return network;
		return new Promise(function(resolve)
		{
			var timer=setTimeout(function(){resolve(hit);},4000);
			network.then(function(response)
			{
				clearTimeout(timer);
				resolve(response.status<500?response:hit);
			},function(){clearTimeout(timer);resolve(hit);});
		});
	}));
});
