document.getElementById("demo").innerHTML = "Hello world";
document.getElementById("demo2").innerHTML = "Fiona is the best ";
/*window.alert("Hi, you are most welcome here");*/ 

var x,y,z;
x=1;
y=2;
z=x+y;
function myfunction(){
    /*document.write("count one to three "+ z +" is it okay");*/
    document.getElementById("demo2").innerHTML = "Can you count";
    document.getElementById("demo3").innerHTML = "yes " + x + y + z;
}
var person ={name:"Fiona", age :25, city:"Kampala"};
document.getElementById("demo4").innerHTML = "My name is " + person.name +
 " and I am " + person.age + " years old living in " + person.city;

 function myfunction2(p1,p2){
    return p1*p2;
 }
 document.getElementById("demo5").innerHTML = "The product of 4 and 5 is " + myfunction2(4,5);