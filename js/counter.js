window.addEventListener('click',function(event){
    let counter;
    //перевірка чи є елемент по якому ми клікнули кнопкою "+" чи "-"
    if(event.target.dataset.action==='plus'||event.target.dataset.action==='minus'){
        //знаходимо батьківський клас
        const counterWrapper=event.target.closest('.counter-wrapper');
        //знаходимо потрібний лічильник
        counter=counterWrapper.querySelector('[data-counter]');
    }
    if(event.target.dataset.action==='plus'){
        //збільшуємо лічильник
        counter.innerText=++counter.innerText;
    }
    if(event.target.dataset.action==='minus'){
        if(parseInt(counter.innerText)>1){
            counter.innerText=--counter.innerText;
        }else if(event.target.closest('.cart-wrapper')&&parseInt(counter.innerText)===1){
            //видаляємо товар з кошика
            event.target.closest('.cart-item').remove();
            toggleCartStatus();
            calcCartPrice();
            showToast('Товар видалено з кошика');
        }
    }
    if(event.target.hasAttribute('data-action')&&event.target.closest('.cart-wrapper')){
        calcCartPrice();
    }
});
