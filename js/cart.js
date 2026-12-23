const cartWrapper=document.querySelector('.cart-wrapper');
let toastTimer;
//показ повідомлення по центру екрана
function showToast(text){
    const toast=document.getElementById('toast');
    toast.innerText=text;
    toast.style.display='block';
    clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){
        toast.style.display='none';
    },2000);
}
window.addEventListener('click',function(event){
    if(event.target.hasAttribute('data-cart')){
        const card=event.target.closest('.card');
        const productInfo={
            id:card.dataset.id,//код певної карточки
            imgSrc:card.querySelector('.product-img').getAttribute('src'),//шлях до картинки
            title:card.querySelector('.item-title').innerText,//назва товару
            itemsInBox:card.querySelector('[data-items-in-box]').innerText,//кількість шматків
            weight:card.querySelector('.price__weight').innerText,//вага порції
            price:card.querySelector('.price__currency').innerText,//ціна порції
            counter:card.querySelector('[data-counter]').innerText//лічильник
        };
        const itemInCart=cartWrapper.querySelector(`[data-id="${productInfo.id}"]`);
        if(itemInCart){
            const counterElement=itemInCart.querySelector('[data-counter]');
            counterElement.innerText=parseInt(counterElement.innerText)+parseInt(productInfo.counter);
        }else{
            const cartItemHTML=`
            <div class="cart-item" data-id="${productInfo.id}">
                <div class="cart-item__top">
                    <div class="cart-item__img">
                        <img src="${productInfo.imgSrc}" alt="">
                    </div>
                    <div class="cart-item__desc">
                        <div class="cart-item__title">${productInfo.title}</div>
                        <div class="cart-item__weight">${productInfo.itemsInBox} / ${productInfo.weight}</div>
                        <div class="cart-item__details">
                            <div class="items items--small counter-wrapper">
                                <div class="items__control" data-action="minus">-</div>
                                <div class="items__current" data-counter="">${productInfo.counter}</div>
                                <div class="items__control" data-action="plus">+</div>
                            </div>
                            <div class="price">
                                <div class="price__currency">${productInfo.price}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;
            cartWrapper.insertAdjacentHTML('beforeend',cartItemHTML);
        }
        card.querySelector('[data-counter]').innerText='1';
        toggleCartStatus();
        calcCartPrice();
        showToast(`Додано у кошик: ${productInfo.title}`);
    }
});
//оформлення замовлення
const orderFormEl=document.querySelector('#order-form form');
orderFormEl.addEventListener('submit',function(event){
    event.preventDefault();
    const phoneInput=orderFormEl.querySelector('input');
    if(phoneInput.value.trim()===''){
        showToast('Введіть номер телефону!');
        return;
    }
    cartWrapper.innerHTML='';
    phoneInput.value='';
    toggleCartStatus();
    calcCartPrice();
    showToast('Замовлення оформлено! Дякуємо!');
});
