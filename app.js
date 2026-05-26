let container=document.querySelector(".container");
let input=document.querySelector("input");
let str="";
input.vlaue=str;
container.addEventListener("click",(event)=>{
    if(event.target.nodeName=="BUTTON"){
         if(event.target.innerHTML=="="){
            if(input.value==undefined||input.value==""){
                alert("Unvalid expression");
            }
            else{
          try{  str=input.value;
            let evaluation=eval(str);
                input.value=evaluation;
                str=input.value;
            }
            catch(e){
                str="";
                input.value="";
                alert("unvalid expression");
                 }
               }
         }
            else if(event.target.innerHTML=="CC"){
            str="";
            input.value=str;
         }
         else if(event.target.innerHTML=="x"){
            str=input.value;
            str=str+"*";
            input.value=str;
         }
         else if(event.target.innerHTML=="C"){
            let arr=[...str];
            arr.pop();
            str="";
            for(let i=0;i<arr.length;i++){
                str=str+arr[i];
            }
            input.value=str;
         }
         else {
            str=input.value;
            str=str+event.target.innerHTML;
            input.value=str;
         }
    }
})
input.addEventListener("keydown",(e)=>{
    if(e.code=="Enter"||e.code=="NumpadEnter")
{if(input.value==undefined||input.value==""){
                alert("Unvalid expression");
            }
            else{
          try{  str=input.value;
            let evaluation=eval(str);
                input.value=evaluation;
                str=input.value;
            }
            catch(e){
                str="";
                input.value="";
                alert("unvalid expression");
                 }
               }}
        else if(e.code=="Delete"){
            let arr=[...str];
            arr.pop();
            str="";
            for(let i=0;i<arr.length;i++){
                str=str+arr[i];
            }
            input.value=str;
        }
}
)