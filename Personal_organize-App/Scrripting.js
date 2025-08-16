var UpdateBtn = document.getElementById("Update-Value-Btn");
var NewBankValue = document.getElementById('Bank-Value');
var NeewPensionValue = document.getElementById('Pension-Value');
var NewInvestmentValue = document.getElementById('Investments-Value');
var NewAssetsValue = document.getElementById('Assets-Value');
var OldBankValue = document.getElementById('Bank-Num');
var OldPensionValue = document.getElementById('Pension-Num');
var OldInvestmentValue = document.getElementById('Investment-Num');
var OldAssetsValue = document.getElementById('Assets-Num');
var PopUpBtn = document.getElementById('Update-Btn');
var DialogueBox = document.getElementById('Dialogue-Container');
var CloseDialogue = document.getElementById('Cancel-Btn');
var TotalNetWorth = document.getElementById('NetWorth');
PopUpBtn.addEventListener('click', function () {
    DialogueBox.classList.add('Display');
    DialogueBox.classList.remove('Hide');
});
CloseDialogue.addEventListener('click', function () {
    DialogueBox.classList.add('Hide');
    DialogueBox.classList.remove('Display');
});
UpdateBtn.addEventListener('click', function () {
    // Update with new values
    var Bvalue = NewBankValue.value === "" ? 0 : parseFloat(NewBankValue.value);
    var IValue = NewInvestmentValue.value === "" ? 0 : parseFloat(NewInvestmentValue.value);
    var PValue = NeewPensionValue.value === "" ? 0 : parseFloat(NeewPensionValue.value);
    var AValue = NewAssetsValue.value === "" ? 0 : parseFloat(NewAssetsValue.value);
    OldBankValue.textContent = "R" + (NewBankValue.value === "" ? "0.00" : parseFloat(NewBankValue.value).toString());
    OldPensionValue.textContent = "R" + (NeewPensionValue.value === "" ? "0.00" : parseFloat(NeewPensionValue.value).toString());
    OldInvestmentValue.textContent = "R" + (NewInvestmentValue.value === "" ? "0.00" : parseFloat(NewInvestmentValue.value).toString());
    OldAssetsValue.textContent = "R" + (NewAssetsValue.value === "" ? "0.00" : parseFloat(NewAssetsValue.value).toString());
    DialogueBox.classList.add('Hide');
    var TotalValue = Bvalue + IValue + PValue + AValue;
    TotalNetWorth.textContent = "R" + TotalValue.toString();
    DialogueBox.classList.add('Hide');
    DialogueBox.classList.remove('Display');
});
