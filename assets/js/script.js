document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu'), nav=document.querySelector('.header nav');
 if(menu&&nav) menu.addEventListener('click',()=>nav.classList.toggle('open'));
 document.querySelectorAll('.filters').forEach(group=>{
  group.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
   group.querySelectorAll('button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
   const f=btn.dataset.filter, scope=group.parentElement;
   scope.querySelectorAll('[data-category]').forEach(card=>card.hidden=f!=='all'&&card.dataset.category!==f);
  }));
 });
});
