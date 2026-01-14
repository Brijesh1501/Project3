/*function transScalebar(){
   let scale=document.getElementsByClassName('.transScale');
   let icon=document.getElementsByClassName('.icon');
   if((scale.style.transform==='scaleY(0)')&& (scale.style.display==='none')){
    scale.style.transform='scaleY(1)'
    scale.style.display='block'
    icon.style.transform='rotate(45deg)'
   }else{
    scale.style.transform='scaleY(0)'
    scale.style.display='none'
    icon.style.transform='rotate(0deg)'

   }
}*/
/*
function transScalebar() {
    let scales = document.getElementsByClassName('transScale');
    let icons = document.getElementsByClassName('icon');
  
    // Assuming you want to apply the transformation to the first element in the collection
    for (let i = 0; i < scales.length; i++) {
    if (scale.style.transform === 'scaleY(0)') {
      scale.style.transform = 'scaleY(1)';
      scale.style.display = 'block';
      icon.style.transform = 'rotate(45deg)';
    } else {
      scale.style.transform = 'scaleY(0)';
      scale.style.display = 'none';
      icon.style.transform = 'rotate(0deg)';
    }
  }
   *//*
  function transScalebar() {
    let scales = document.getElementsByClassName('transScale');
    let icons = document.getElementsByClassName('icon');
  
    for (let i = 0; i < scales.length; i++) {
      let scale = scales[i];
      let icon = icons[i];
  
      if (scale.style.transform === 'scaleY(0)' && scale.style.display === 'none') {
        scale.style.transform = 'scaleY(1)';
        scale.style.display = 'block';
        icon.style.transform = 'rotate(45deg)';
      } else {
        scale.style.transform = 'scaleY(0)';
        scale.style.display = 'none';
        icon.style.transform = 'rotate(0deg)';
      }
    }
  }
*/
    


