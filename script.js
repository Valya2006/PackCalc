class PackCalculator {

	constructor() {
		this.banksInBox = null;  // банок в коробке
		this.boxesInPallet = null;  // коробок в поддоне  
		this.banksInPackage = null;  // банок в упаковке
		this.inputBoxes = null;  // введенное количество коробок

		this.init()
	}

	init() {
		this.setupEventListeners(); // обработчик для кнопки
	}

	setupEventListeners() {
		const calculateBtn = document.querySelector('.calculate-btn');
		calculateBtn.addEventListener('click', () => {
			this.updateInputValues() // обновление данных
			this.calculate() // запуск калькулятора
		})


	}

	updateInputValues() {
		this.banksInBox = parseInt(document.querySelector('[data-key="banksInBox"]').value) || 16;
		this.boxesInPallet = parseInt(document.querySelector('[data-key="boxesInPallet"]').value) || 30
		this.banksInPackage = parseInt(document.querySelector('[data-key="banksInPackage"]').value) || 90
		this.inputBoxes = parseInt(document.querySelector('[data-key="inputBoxes"]').value) || 0
	}

	calculate() {
		const fullPallets = Math.floor(this.inputBoxes / this.boxesInPallet);
		const restBoxes = this.inputBoxes % this.boxesInPallet;

		const fullBanks = this.inputBoxes * this.banksInBox

		const fullPackaging = Math.floor(fullBanks / this.banksInPackage)
		const restBanks = fullBanks % this.banksInPackage

		this.showResults({
			fullPallets,
			restBoxes,
			fullPackaging,
			restBanks,
			fullBanks
		})
	}

	showResults(result) {
		const resultPallets = document.querySelector('[data-value="palets"]');
    const resultPackage = document.querySelector('[data-value="package"]');
    const resultBanks = document.querySelector('[data-value="banks"]');

		const resultPalletstext = `${result.fullPallets} подд. + ${result.restBoxes} кор.`
		const resultPackagetext = `${result.fullPackaging} упак. + ${result.restBanks} бан.`
		const resultBankstext = `${result.fullBanks} бан`

		resultPallets.textContent = resultPalletstext;
		resultPackage.textContent = resultPackagetext;
		resultBanks.textContent = resultBankstext;
	}
}

new PackCalculator()