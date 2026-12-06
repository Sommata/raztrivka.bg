/* Google tag (gtag.js) for raztrivka.bg */

// Инициализация на dataLayer и функцията gtag()
	window.dataLayer = window.dataLayer || [];
	function gtag(){dataLayer.push(arguments);}
	gtag('js', new Date());

	// АСИНХРОНЕН БЛОК ЗА ЗАРЕЖДАНЕ НА gtag.js
	(function() {
		var script = document.createElement('script');
		
		// Атрибут 'async' е критичен за неблокиращо зареждане
		script.async = true;    
		
		// ВАШИЯТ ID: G-BY4QXB5N8W
		script.src = "https://www.googletagmanager.com/gtag/js?id=G-BY4QXB5N8W";

		// Намира първия скрипт в документа
		var firstScript = document.getElementsByTagName('script')[0];
		
		// Вмъква новия скрипт (gtag.js) преди първия скрипт
		firstScript.parentNode.insertBefore(script, firstScript);
	})();

	// Конфигуриране на Вашия измервателен ID
	gtag('config', 'G-BY4QXB5N8W');

/* End of Google tag (gtag.js) for raztrivka.bg */