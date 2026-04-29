const tabHead=document.querySelectorAll('.tabhead li'); 
 

function onChangeHandler(eve){ 
      let targetId= eve.target.dataset.id; 
   //this code is for to change bg-color of selected tab.....
     document.querySelector('.tabhead .active').classList.remove('active');
       eve.target.classList.add('active'); 

    //this code is for to show selected tab-content....   
     let visibleDiv= document.querySelector('.tab-content.active');
        visibleDiv.classList.remove('active'); 
        
     let selectDiv = document.getElementById(targetId); 
       selectDiv.classList.add('active');   
}



tabHead.forEach(li=>li.addEventListener('click', onChangeHandler))