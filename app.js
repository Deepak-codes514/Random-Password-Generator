var inputelem=document.querySelector("input");
var btnelem=document.querySelector("button");

function passMaker(length){
    let allChar="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%&*";
    let password="";
    var i=1;
    while(i<=length){
        let rdx=Math.floor(Math.random()*allChar.length)
        password =password+allChar[rdx]
        i++;
    }
    inputelem.value=password
}

btnelem.addEventListener("click",function(){
    passMaker(5);
});