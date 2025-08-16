const UpdateBtn = document.getElementById("Update-Value-Btn") as HTMLButtonElement;
const NewBankValue = document.getElementById('Bank-Value') as HTMLInputElement;
const NeewPensionValue = document.getElementById('Pension-Value') as HTMLInputElement;
const NewInvestmentValue = document.getElementById('Investments-Value') as HTMLInputElement;
const NewAssetsValue = document.getElementById('Assets-Value') as HTMLInputElement;
const OldBankValue = document.getElementById('Bank-Num') as HTMLHeadElement 
const OldPensionValue = document.getElementById('Pension-Num') as HTMLHeadElement;
const OldInvestmentValue = document.getElementById('Investment-Num') as HTMLHeadElement;
const OldAssetsValue = document.getElementById('Assets-Num') as HTMLHeadElement;
const PopUpBtn = document.getElementById('Update-Btn') as HTMLButtonElement;
const DialogueBox = document.getElementById('Dialogue-Container') as HTMLDivElement;
const CloseDialogue = document.getElementById('Cancel-Btn') as HTMLButtonElement;    
const TotalNetWorth = document.getElementById('NetWorth') as HTMLHeadElement;

PopUpBtn.addEventListener('click',()=>{
    DialogueBox.classList.add('Display');
    DialogueBox.classList.remove('Hide');
})

CloseDialogue.addEventListener('click',()=>{
    DialogueBox.classList.add('Hide');
    DialogueBox.classList.remove('Display');
    
})


UpdateBtn.addEventListener('click', () => {
    // Update with new values
    let Bvalue = NewBankValue.value === ""? 0: parseFloat(NewBankValue.value);
    let IValue = NewInvestmentValue.value === ""? 0: parseFloat(NewInvestmentValue.value);
    let PValue = NeewPensionValue.value ===""? 0:parseFloat(NeewPensionValue.value);
    let AValue = NewAssetsValue.value === ""?0:parseFloat(NewAssetsValue.value);
    

    
    OldBankValue.textContent = "R" + (NewBankValue.value === "" ? "0.00" : parseFloat(NewBankValue.value).toString());
    OldPensionValue.textContent = "R" + (NeewPensionValue.value === "" ? "0.00" : parseFloat(NeewPensionValue.value).toString());
    OldInvestmentValue.textContent = "R" + (NewInvestmentValue.value === "" ? "0.00" : parseFloat(NewInvestmentValue.value).toString());
    OldAssetsValue.textContent = "R" + (NewAssetsValue.value === "" ? "0.00" : parseFloat(NewAssetsValue.value).toString());
    DialogueBox.classList.add('Hide');

    let TotalValue = Bvalue + IValue + PValue + AValue;
    
    TotalNetWorth.textContent = "R" + TotalValue.toString();
    DialogueBox.classList.add('Hide');
    DialogueBox.classList.remove('Display');

});


